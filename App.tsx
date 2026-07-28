
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { CodeAnalyzer } from './components/CodeAnalyzer';
import { ViewType } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('DASHBOARD');

  const renderView = () => {
    switch (currentView) {
      case 'DASHBOARD':
        return <Dashboard />;
      case 'CODE_ANALYZER':
        return <CodeAnalyzer />;
      case 'PREDICTION_MODEL':
        return (
          <div className="bg-white p-12 rounded-2xl shadow-sm border border-slate-100 text-center">
            <div className="text-4xl mb-4">🔬</div>
            <h2 className="text-2xl font-bold text-slate-900">Advanced Metrics</h2>
            <p className="text-slate-500 mt-2 max-w-md mx-auto">This module is currently processing the latest training batches. Check back soon for SHAP values and feature importance maps.</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      
      <main className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full">
        <header className="mb-10 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {currentView === 'DASHBOARD' && 'Predictive Transport Insights'}
              {currentView === 'CODE_ANALYZER' && 'AI Code Debugger'}
              {currentView === 'PREDICTION_MODEL' && 'Model Deep Dive'}
            </h2>
            <p className="text-slate-500 text-sm mt-1">Real-time demand analytics powered by Random Forest regression.</p>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider animate-pulse">
              Live Engine
            </span>
            <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-200">
              ML
            </div>
          </div>
        </header>

        {renderView()}

        <footer className="mt-20 border-t border-slate-200 pt-8 pb-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-xs">
            <p>© 2024 CityFlow ML Research Group. Proprietary Model V2.1</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-indigo-600 transition-colors">Documentation</a>
              <a href="#" className="hover:text-indigo-600 transition-colors">API Reference</a>
              <a href="#" className="hover:text-indigo-600 transition-colors">System Health</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
