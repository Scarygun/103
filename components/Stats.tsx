
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Translation } from '../types';
import { Logo } from './Logo';

interface StatsProps {
  t: Translation;
  theme: 'light' | 'dark';
}

export const Stats: React.FC<StatsProps> = ({ t, theme }) => {
  const chartData = [
    { name: theme === 'dark' ? 'Traditional' : 'An\'anaviy', time: 35, color: theme === 'dark' ? '#1e293b' : '#94a3b8' },
    { name: 'AIMEDX', time: 15, color: '#0d9488' },
  ];

  return (
    <section id="stats" className="py-32 bg-white-500 scroll-mt-32">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-12">
            <h2 className="text-5xl lg:text-7xl font-black tracking-tighter text-slate-900">{t.stats}</h2>
            <p className="text-xl text-slate-600 leading-relaxed font-medium">
              {t.statsSub}
            </p>

            <div className="grid grid-cols-2 gap-12 py-6">
              <div className="space-y-3">
                <p className="text-6xl font-black text-teal-600 tabular-nums">50%</p>
                <div className="w-10 h-1 bg-teal-500 rounded-full shadow-md shadow-teal-500/20"></div>
                <p className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Speedup</p>
              </div>
              <div className="space-y-3">
                <p className="text-6xl font-black text-emerald-600 tabular-nums">92%</p>
                <div className="w-10 h-1 bg-emerald-500 rounded-full shadow-md shadow-emerald-500/20"></div>
                <p className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Accuracy</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-200 p-12 md:p-16 rounded-[4rem] h-[500px] border border-slate-200 relative overflow-hidden group shadow-xl">
            <div className="absolute top-0 right-0 p-8">
              <div className="w-12 h-12 bg-white border border-slate-200 rounded-2xl flex items-center justify-center shadow-sm">
                <Logo size={28} />
              </div>
            </div>

            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 40, right: 30, left: 20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#00000008" />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#94a3b8', fontWeight: 800, fontSize: 12 }}
                  dy={15}
                />
                <YAxis hide />
                <Tooltip
                  cursor={{ fill: '#00000005' }}
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderRadius: '20px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                    padding: '16px',
                    fontWeight: 'bold',
                    color: '#0f172a'
                  }}
                />
                <Bar dataKey="time" radius={[16, 16, 16, 16]} barSize={70}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>

            <div className="absolute bottom-10 left-0 right-0 text-center">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Response Time Comparison (Minutes)</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
