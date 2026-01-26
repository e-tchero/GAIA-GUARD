import React from 'react';

export default function SimulationStudio() {
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold font-display mb-6 text-cyan-400">AI Simulation Studio</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-slate-900/50 backdrop-blur border border-slate-800 p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-4">Configuration</h2>
          {/* Controls will go here */}
          <p className="text-slate-400">Select disaster type and parameters...</p>
        </div>
        <div className="lg:col-span-2 bg-slate-900/50 backdrop-blur border border-slate-800 p-6 rounded-xl min-h-[500px] flex items-center justify-center">
          <p className="text-slate-500">Visualization Viewport</p>
        </div>
      </div>
    </div>
  );
}
