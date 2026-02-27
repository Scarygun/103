
import React from 'react';
import { PhoneCall } from 'lucide-react';
import { Translation } from '../types';

interface HowItWorksProps {
  t: Translation;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ t }) => {
  const steps = [
    { num: '01', title: t.step1Title, desc: t.step1Desc },
    { num: '02', title: t.step2Title, desc: t.step2Desc },
    { num: '03', title: t.step3Title, desc: t.step3Desc },
  ];

  return (
    <section id="how-it-works" className="py-32 bg-gray-200 border-y border-slate-200 scroll-mt-32">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-16">
            <div className="space-y-6 text-center lg:text-left">
              <h2 className="text-5xl lg:text-7xl font-black tracking-tighter text-slate-900">{t.howItWorks}</h2>
              <p className="text-slate-500 text-xl font-medium leading-relaxed">{t.howItWorksSub}</p>
            </div>
            
            <div className="space-y-12">
              {steps.map((step) => (
                <div key={step.num} className="flex gap-10 group">
                  <span className="text-7xl font-black text-slate-200 group-hover:text-teal-100 transition-colors duration-500 tabular-nums leading-none">{step.num}</span>
                  <div className="space-y-3 pt-1">
                    <h4 className="text-2xl font-black text-slate-900 group-hover:text-teal-600 transition-colors duration-300">{step.title}</h4>
                    <p className="text-slate-600 font-medium text-lg leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="bg-white rounded-[4rem] p-16 lg:p-24 overflow-hidden relative shadow-2xl border border-slate-100">
              <div className="absolute top-0 right-0 w-80 h-80 bg-teal-500 blur-[140px] opacity-10"></div>
              <div className="relative z-10 space-y-16">
                <div className="flex items-center gap-6 bg-gray-200 p-5 rounded-3xl border border-slate-200 backdrop-blur-2xl">
                  <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center">
                    <PhoneCall className="text-emerald-600 w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-black tracking-widest uppercase mb-0.5">Live Processing</p>
                    <p className="text-slate-900 font-black text-lg uppercase tracking-tight">AI SYNC ACTIVE</p>
                  </div>
                </div>
                
                <div className="flex items-end justify-center gap-3 h-48">
                  {[40, 70, 45, 90, 110, 80, 100, 60, 50, 70].map((h, i) => (
                    <div 
                      key={i} 
                      className="flex-1 bg-gradient-to-t from-teal-500 to-teal-400 rounded-full animate-pulse shadow-md" 
                      style={{ height: `${(h/110)*100}%`, animationDelay: `${i * 100}ms` }}
                    ></div>
                  ))}
                </div>
                
                <div className="text-center">
                  <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Triage Algorithm v4.2</p>
                  <p className="text-slate-900 font-bold">{t.phoneAiAnalyzing}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
