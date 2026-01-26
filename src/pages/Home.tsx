import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { AlertTriangle, Wind, Zap } from 'lucide-react';
import GestureController from '../components/GestureController';
import { useGestureStore } from '../store/gestureStore';
import * as THREE from 'three';

function RotatingGlobe() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { isHandDetected, gesture, handPosition } = useGestureStore();
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      // Base rotation speed
      let rotationSpeed = 0.1;

      if (isHandDetected) {
        if (gesture === 'CLOSED_FIST') {
          // Stop rotation on fist
          rotationSpeed = 0;
        } else if (gesture === 'OPEN_HAND') {
          // Control rotation with hand position (x axis)
          // handPosition.x is -1 (left) to 1 (right)
          // We want moving right to rotate faster clockwise (negative Y) or counter-clockwise?
          // Let's say moving hand right (positive x) makes it rotate faster in that direction
          rotationSpeed = -handPosition.x * 2.0; 
        }
      }

      meshRef.current.rotation.y += delta * rotationSpeed;
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[2, 64, 64]} />
      <meshStandardMaterial color="#1e40af" wireframe />
    </mesh>
  );
}

export default function Home() {
  return (
    <div className="relative w-full h-[calc(100vh-64px)] overflow-hidden bg-black">
      {/* Gesture Controller */}
      <GestureController />

      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          <RotatingGlobe />
          <OrbitControls enableZoom={false} autoRotate={false} />
        </Canvas>
      </div>

      {/* UI Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none p-6 flex flex-col justify-between">
        {/* Top Bar */}
        <div className="flex justify-between items-start">
          <div className="bg-slate-900/80 backdrop-blur border border-slate-700 p-4 rounded-lg pointer-events-auto">
            <h2 className="text-cyan-400 font-display text-lg mb-2">Global Status</h2>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2 text-red-400">
                <AlertTriangle className="w-4 h-4" />
                <span>3 Critical Alerts</span>
              </div>
              <div className="flex items-center gap-2 text-yellow-400">
                <Wind className="w-4 h-4" />
                <span>Storm System (Pacific)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex justify-center">
          <div className="bg-slate-900/80 backdrop-blur border border-slate-700 px-6 py-3 rounded-full pointer-events-auto flex gap-4">
             <button className="flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition-colors">
               <Zap className="w-4 h-4" />
               Quick Simulation
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
