import React from 'react';

export default function AlertsHub() {
  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold font-display mb-6 text-cyan-400">Alert Management Hub</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Active Alerts', value: '12', color: 'text-red-500' },
          { label: 'People at Risk', value: '2.4M', color: 'text-orange-500' },
          { label: 'Sent Notifications', value: '850k', color: 'text-blue-500' },
          { label: 'Response Rate', value: '94%', color: 'text-emerald-500' },
        ].map((stat) => (
          <div key={stat.label} className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl">
            <div className="text-slate-400 text-sm mb-1">{stat.label}</div>
            <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
