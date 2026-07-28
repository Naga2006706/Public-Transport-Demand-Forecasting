
import React, { useState } from 'react';
import { analyzeMLError } from '../services/geminiService';
import { MLAnalysisResponse } from '../types';

export const CodeAnalyzer: React.FC = () => {
  const [input, setInput] = useState('');
  const [analysis, setAnalysis] = useState<MLAnalysisResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async (textToAnalyze?: string) => {
    const finalInput = textToAnalyze || input;
    if (!finalInput.trim()) return;
    
    setIsLoading(true);
    try {
      const result = await analyzeMLError(finalInput);
      setAnalysis(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadExampleError = () => {
    const example = `File "C:\\Users\\venka\\OneDrive\\Documents\\ML\\PublicTransport.py", line 1
    ML Project: Public Transport Demand Prediction IndentationError: unexpected indent`;
    setInput(example);
    handleAnalyze(example);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-semibold mb-1">ML Code Debugger</h3>
            <p className="text-sm text-slate-500">Paste your Python code or traceback error below.</p>
          </div>
          <button 
            onClick={loadExampleError}
            className="text-xs font-medium text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full hover:bg-indigo-100 transition-colors"
          >
            Fix Indentation Error Example
          </button>
        </div>
        
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste code here... e.g. IndentationError: unexpected indent"
          className="w-full h-48 p-4 bg-slate-50 border border-slate-200 rounded-xl font-mono text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
        
        <button
          onClick={() => handleAnalyze()}
          disabled={isLoading}
          className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50 flex items-center gap-2"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Analyzing with Gemini 3...
            </>
          ) : (
            'Analyze Code'
          )}
        </button>
      </div>

      {analysis && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-4">
            <div className="flex items-center gap-2 text-indigo-600">
              <span className="text-xl">✨</span>
              <h4 className="font-bold">AI Diagnosis</h4>
            </div>
            <p className="text-slate-700 leading-relaxed border-l-4 border-indigo-200 pl-4 italic">
              {analysis.summary}
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mt-6 pt-4 border-t border-slate-50">
              <div className="space-y-3">
                <h5 className="text-sm font-bold text-red-600 flex items-center gap-2">
                  <span className="bg-red-50 p-1 rounded">⚠️</span> Detected Issues
                </h5>
                <ul className="space-y-2">
                  {analysis.detectedErrors.map((err, i) => (
                    <li key={i} className="text-sm text-slate-600 flex gap-2">
                      <span className="text-red-400">•</span> {err}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <h5 className="text-sm font-bold text-green-600 flex items-center gap-2">
                  <span className="bg-green-50 p-1 rounded">💡</span> Recommended Fixes
                </h5>
                <ul className="space-y-2">
                  {analysis.recommendations.map((rec, i) => (
                    <li key={i} className="text-sm text-slate-600 flex gap-2">
                      <span className="text-green-400">✓</span> {rec}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
