import React, { useEffect, useRef, useState } from 'react';
import Webcam from 'react-webcam';
import { Hands, Results, HAND_CONNECTIONS } from '@mediapipe/hands';
import { Camera } from '@mediapipe/camera_utils';
import { drawConnectors, drawLandmarks } from '@mediapipe/drawing_utils';
import { useGestureStore } from '../store/gestureStore';
import { Camera as CameraIcon, CameraOff } from 'lucide-react';

const GestureController: React.FC = () => {
  const webcamRef = useRef<Webcam>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [cameraActive, setCameraActive] = useState(false);
  
  const { setHandDetected, setGesture, setHandPosition } = useGestureStore();

  useEffect(() => {
    let camera: Camera | null = null;
    let hands: Hands | null = null;

    if (cameraActive && webcamRef.current && webcamRef.current.video) {
      hands = new Hands({
        locateFile: (file) => {
          return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
        },
      });

      hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5,
      });

      hands.onResults(onResults);

      camera = new Camera(webcamRef.current.video, {
        onFrame: async () => {
          if (webcamRef.current?.video && hands) {
            await hands.send({ image: webcamRef.current.video });
          }
        },
        width: 640,
        height: 480,
      });

      camera.start();
    }

    return () => {
      if (camera) camera.stop();
      if (hands) hands.close();
    };
  }, [cameraActive]);

  const onResults = (results: Results) => {
    const canvasCtx = canvasRef.current?.getContext('2d');
    if (!canvasCtx || !canvasRef.current) return;

    canvasCtx.save();
    canvasCtx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    
    // Draw video feed for feedback
    if (results.image) {
        canvasCtx.drawImage(
            results.image, 0, 0, canvasRef.current.width, canvasRef.current.height);
    }

    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
      setHandDetected(true);
      const landmarks = results.multiHandLandmarks[0];

      // Draw hand landmarks
      drawConnectors(canvasCtx, landmarks, HAND_CONNECTIONS,
                     {color: '#00FF00', lineWidth: 5});
      drawLandmarks(canvasCtx, landmarks, {color: '#FF0000', lineWidth: 2});

      // Simple Gesture Detection Logic
      // 1. Hand Position (Center of Palm - rough approximation using wrist and middle finger base)
      const wrist = landmarks[0];
      const middleFingerBase = landmarks[9];
      const centerX = (wrist.x + middleFingerBase.x) / 2;
      const centerY = (wrist.y + middleFingerBase.y) / 2;
      
      // Invert X because webcam is mirrored usually, but MediaPipe coordinates might need adjustment
      // MediaPipe x: 0 (left) -> 1 (right). 
      // We map this to -1 to 1 for easier rotation control.
      setHandPosition((centerX - 0.5) * 2, (centerY - 0.5) * 2);

      // 2. Open Hand vs Closed Fist
      // Check if finger tips are close to wrist or palm center
      const thumbTip = landmarks[4];
      const indexTip = landmarks[8];
      const middleTip = landmarks[12];
      const ringTip = landmarks[16];
      const pinkyTip = landmarks[20];

      // Simple check: are fingertips above the middle finger base (y coordinate is lower for higher points in image coords)
      // Actually, easier check: distance between wrist and tips.
      // If all tips are close to wrist -> Fist.
      
      // Better: Check if fingers are extended.
      // Y of tip < Y of pip (second joint) usually means extended (if hand is upright).
      const isIndexExtended = indexTip.y < landmarks[6].y;
      const isMiddleExtended = middleTip.y < landmarks[10].y;
      const isRingExtended = ringTip.y < landmarks[14].y;
      const isPinkyExtended = pinkyTip.y < landmarks[18].y;

      if (!isIndexExtended && !isMiddleExtended && !isRingExtended && !isPinkyExtended) {
        setGesture('CLOSED_FIST');
      } else if (isIndexExtended && isMiddleExtended && isRingExtended && isPinkyExtended) {
        setGesture('OPEN_HAND');
      } else {
        setGesture('POINTING'); // catch-all for now
      }

    } else {
      setHandDetected(false);
      setGesture('NONE');
    }
    canvasCtx.restore();
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      <button 
        onClick={() => setCameraActive(!cameraActive)}
        className={`p-3 rounded-full backdrop-blur-md border transition-all ${
          cameraActive 
            ? 'bg-cyan-500/20 border-cyan-400 text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.5)]' 
            : 'bg-slate-900/80 border-slate-700 text-slate-400 hover:text-cyan-400'
        }`}
      >
        {cameraActive ? <CameraIcon size={24} /> : <CameraOff size={24} />}
      </button>

      {cameraActive && (
        <div className="relative w-48 h-36 rounded-lg overflow-hidden border-2 border-cyan-500/50 bg-black/50 backdrop-blur">
            {/* Hidden webcam element for MediaPipe to consume */}
          <Webcam
            ref={webcamRef}
            className="hidden"
            width={640}
            height={480}
            screenshotFormat="image/jpeg"
            videoConstraints={{ facingMode: "user" }}
          />
          {/* Canvas for drawing the output with landmarks */}
          <canvas
            ref={canvasRef}
            className="w-full h-full object-cover transform -scale-x-100" // Mirror effect
            width={640}
            height={480}
          />
          <div className="absolute top-2 left-2 text-[10px] text-cyan-400 font-mono">
            GAIA VISION: ONLINE
          </div>
        </div>
      )}
    </div>
  );
};

export default GestureController;
