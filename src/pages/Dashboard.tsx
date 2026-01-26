import React from 'react';

export default function Dashboard() {
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold font-display mb-6 text-cyan-400">User Dashboard</h1>
      <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">Welcome back, Commander</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-800/50 p-4 rounded-lg">
            <h3 className="font-medium mb-2">Saved Simulations</h3>
            <p className="text-slate-400 text-sm">No simulations saved yet.</p>
          </div>
          <div className="bg-slate-800/50 p-4 rounded-lg">
            <h3 className="font-medium mb-2">Recent Activity</h3>
            <p className="text-slate-400 text-sm">System login detected.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
