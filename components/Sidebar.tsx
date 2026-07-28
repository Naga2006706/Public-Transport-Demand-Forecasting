
import React from 'react';
import { ViewType } from '../types';

interface SidebarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: 'DASHBOARD' as ViewType, label: 'Predictive Insights', icon: '📊' },
    { id: 'CODE_ANALYZER' as ViewType, label: 'ML Code Debugger', icon: '🤖' },
    { id: 'PREDICTION_MODEL' as ViewType, label: 'Model Metrics', icon: '⚡' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 h-screen sticky top-0 hidden md:flex flex-col">
      <div className="p-6">
        <h1 className="text-xl font-bold text-indigo-600 flex items-center gap-2">
          <span>🚇</span> CityFlow
        </h1>
        <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest font-semibold">Demand Engine</p>
      </div>
      
      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              currentView === item.id 
                ? 'bg-indigo-50 text-indigo-700' 
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="bg-slate-900 text-white p-4 rounded-xl">
          <p className="text-xs font-medium opacity-80">AI Credits</p>
          <div className="w-full bg-slate-700 h-1 rounded-full mt-2">
            <div className="bg-indigo-400 h-1 rounded-full w-3/4"></div>
          </div>
          <p className="text-[10px] mt-2 opacity-60 italic">Running on Gemini 3 Pro</p>
        </div>
      </div>
    </aside>
  );
};
