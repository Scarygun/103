
import React from 'react';
import { BrainCircuit, ShieldCheck, Navigation, Clock } from 'lucide-react';
import { Translation } from '../types';

interface FeaturesProps {
  t: Translation;
}

export const Features: React.FC<FeaturesProps> = ({ t }) => {
  const featuresList = [
    { id: '1', title: t.aiTriage, desc: t.aiTriageDesc, icon: <BrainCircuit className="text-teal-600" /> },
    { id: '2', title: t.dmed, desc: t.dmedDesc, icon: <ShieldCheck className="text-emerald-600" /> },
    { id: '3', title: t.tracking, desc: t.trackingDesc, icon: <Navigation className="text-teal-600" /> },
    { id: '4', title: t.responseTime, desc: t.responseTimeDesc, icon: <Clock className="text-red-600" /> },
  ];

  return (
    <section id="features" className="py-32 bg-white scroll-mt-32">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-10 mb-20">
          <div className="max-w-2xl space-y-6">
            <h2 className="text-5xl lg:text-7xl font-black tracking-tighter text-slate-900">{t.features}</h2>
            <p className="text-slate-500 text-xl font-medium">{t.featuresSub}</p>
          </div>
          <div className="hidden lg:block h-px flex-1 bg-slate-100 mx-10 mb-8"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuresList.map((f) => (
            <div key={f.id} className="group relative p-12 rounded-[3rem] bg-gray-200 border border-slate-100 hover:bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
              <div className="mb-10 w-16 h-16 rounded-2xl bg-white border border-slate-100 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                {React.cloneElement(f.icon as React.ReactElement<any>, { size: 30 })}
              </div>
              <h3 className="text-xl font-black mb-4 text-slate-900 group-hover:text-teal-600 transition-colors">{f.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed font-medium">{f.desc}</p>
              
              <div className="absolute top-8 right-8 text-slate-200 font-black text-4xl group-hover:text-teal-100 transition-colors">
                0{f.id}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
