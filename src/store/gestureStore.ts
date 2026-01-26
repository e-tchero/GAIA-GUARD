import { create } from 'zustand';

interface GestureState {
  isHandDetected: boolean;
  gesture: 'NONE' | 'OPEN_HAND' | 'CLOSED_FIST' | 'POINTING';
  handPosition: { x: number; y: number };
  setHandDetected: (detected: boolean) => void;
  setGesture: (gesture: 'NONE' | 'OPEN_HAND' | 'CLOSED_FIST' | 'POINTING') => void;
  setHandPosition: (x: number, y: number) => void;
}

export const useGestureStore = create<GestureState>((set) => ({
  isHandDetected: false,
  gesture: 'NONE',
  handPosition: { x: 0, y: 0 },
  setHandDetected: (detected) => set({ isHandDetected: detected }),
  setGesture: (gesture) => set({ gesture }),
  setHandPosition: (x, y) => set({ handPosition: { x, y } }),
}));
