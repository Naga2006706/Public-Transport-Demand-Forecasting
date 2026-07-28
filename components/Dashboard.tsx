
import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  ScatterChart, Scatter
} from 'recharts';

const sampleData = [
  { time: '06:00', actual: 420, predicted: 400 },
  { time: '08:00', actual: 1200, predicted: 1150 },
  { time: '10:00', actual: 850, predicted: 890 },
  { time: '12:00', actual: 600, predicted: 620 },
  { time: '14:00', actual: 550, predicted: 530 },
  { time: '16:00', actual: 980, predicted: 950 },
  { time: '18:00', actual: 1400, predicted: 1350 },
  { time: '20:00', actual: 700, predicted: 720 },
];

const scatterData = Array.from({ length: 50 }, () => ({
  x: Math.random() * 1000 + 500,
  y: Math.random() * 1000 + 500,
}));

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 min-w-0">
          <p className="text-slate-500 text-sm">Mean Absolute Error</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">42.5</h3>
          <p className="text-xs text-green-600 mt-1">↑ 2.4% vs last run</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 min-w-0">
          <p className="text-slate-500 text-sm">R² Score</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">0.912</h3>
          <p className="text-xs text-indigo-600 mt-1">High Accuracy Model</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 min-w-0">
          <p className="text-slate-500 text-sm">Total Test Samples</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1">30,000</h3>
          <p className="text-xs text-slate-400 mt-1">RandomForest (50 estimators)</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h4 className="font-semibold mb-6">Daily Demand Variation (Actual vs Predicted)</h4>
        {/* Added min-h and relative pos to help Recharts calculate dimensions correctly */}
        <div className="relative h-[300px] w-full min-h-[300px]">
          <ResponsiveContainer width="100%" height="100%" debounce={50}>
            <LineChart data={sampleData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Legend verticalAlign="top" align="right" height={36} iconType="circle" />
              <Line type="monotone" dataKey="actual" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="predicted" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h4 className="font-semibold mb-6">Actual vs Predicted Distribution</h4>
        <div className="relative h-[300px] w-full min-h-[300px]">
          <ResponsiveContainer width="100%" height="100%" debounce={50}>
            <ScatterChart margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis type="number" dataKey="x" name="Actual" unit=" pax" stroke="#94a3b8" fontSize={10} axisLine={false} />
              <YAxis type="number" dataKey="y" name="Predicted" unit=" pax" stroke="#94a3b8" fontSize={10} axisLine={false} />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Scatter name="Data Points" data={scatterData} fill="#818cf8" fillOpacity={0.6} />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
