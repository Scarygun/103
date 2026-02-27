
import React from 'react';
import { Smartphone, CheckCircle2, ShieldAlert } from 'lucide-react';
import { Translation } from '../types';
import { Logo } from './Logo';

interface HeroProps {
  t: Translation;
}

export const Hero: React.FC<HeroProps> = ({ t }) => {
  return (
    <section id="hero" className="relative pt-44 pb-32 overflow-hidden bg-gray-200">
      {/* Dynamic Background Decor */}
      <div className="absolute top-0 right-0 w-[55%] h-full bg-slate-100/50 -skew-x-12 translate-x-1/4 pointer-events-none border-l border-slate-200"></div>
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-teal-500/5 blur-[140px] rounded-full pointer-events-none"></div>
      
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="relative z-10 space-y-12 text-center lg:text-left">
          <div className="inline-flex items-center gap-3 bg-white text-teal-600 px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-slate-200 mx-auto lg:mx-0 shadow-sm backdrop-blur-md">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
            </span>
            Next-Gen AI Emergency Response
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-slate-900 leading-[0.9]">
            {t.heroTitle.split(' ').map((word, i) => (
              <span key={i} className={word.toLowerCase().includes('yechim') || word.toLowerCase().includes('solution') || word.toLowerCase().includes('решение') ? 'text-teal-600 block' : 'inline-block mr-3'}>
                {word}
              </span>
            ))}
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-600 max-w-xl leading-relaxed mx-auto lg:mx-0 font-medium">
            {t.heroSub}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-4 rounded-2xl font-black text-sm shadow-xl shadow-teal-500/20 transition-all flex items-center justify-center gap-3 active:scale-95 group">
              <Smartphone size={18} />
              <span>APP STORE</span>
            </button>
            <button className="bg-white hover:bg-gray-200 text-slate-900 px-8 py-4 rounded-2xl font-black text-sm shadow-sm border border-slate-200 transition-all flex items-center justify-center gap-3 active:scale-95">
              <Smartphone size={18} />
              <span>PLAY MARKET</span>
            </button>
          </div>
        </div>
        
        {/* Modernized Localized Phone Mockup */}
        <div className="relative flex justify-center lg:justify-end">
          <div className="absolute -inset-10 bg-teal-500/10 blur-[150px] rounded-full opacity-50"></div>
          
          <div className="relative z-10 w-full max-w-[340px] lg:max-w-[380px] animate-float">
            {/* Ultra Modern iPhone-style Mockup */}
            <div className="relative rounded-[3.5rem] border-[10px] border-slate-900 bg-white shadow-3xl aspect-[9/19.5] overflow-hidden">
               {/* Dynamic Island */}
               <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-6 bg-slate-950 rounded-full z-30 ring-1 ring-white/5"></div>
               
               {/* Screen Content */}
               <div className="absolute inset-0 bg-gray-200 flex flex-col pt-12">
                  {/* Status Bar */}
                  <div className="px-8 flex justify-between items-center mb-6">
                    <span className="text-xs font-black text-slate-900">9:41</span>
                    <div className="flex gap-1.5">
                      <div className="w-4 h-4 rounded-sm bg-slate-200"></div>
                      <div className="w-5 h-4 rounded-sm bg-slate-200"></div>
                    </div>
                  </div>

                  {/* App Header */}
                  <div className="px-6 flex justify-between items-center mb-10">
                    <div className="p-2 bg-teal-100 rounded-xl">
                      <Logo size={24} />
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white border border-slate-200"></div>
                  </div>

                  {/* Localized Content Inside Phone */}
                  <div className="px-8 space-y-1">
                    <p className="text-[10px] font-black text-teal-600 uppercase tracking-widest">{t.phoneEmergencySystem}</p>
                    <h3 className="text-2xl font-black text-slate-950 leading-tight">{t.phoneHelpTitle}</h3>
                  </div>

                  {/* SOS Card */}
                  <div className="px-6 mt-8">
                    <div className="bg-white rounded-[2.5rem] p-6 border border-slate-100 shadow-sm space-y-4">
                      <div className="flex items-center gap-4 border-b border-slate-200/50 pb-4">
                        <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center shadow-inner">
                          <ShieldAlert className="text-red-600 w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-xs font-black text-slate-950">{t.phoneSosLabel}</p>
                          <p className="text-[10px] text-slate-400 font-bold">{t.phoneSosSub}</p>
                        </div>
                      </div>
                      <button className="w-full py-4 bg-teal-500 hover:bg-teal-600 text-white rounded-2xl font-black text-xs tracking-widest shadow-lg shadow-teal-500/20 active:scale-95 transition-all">
                        {t.phoneRequestButton}
                      </button>
                    </div>
                  </div>

                  {/* Voice Graph Simulation */}
                  <div className="flex-1 mt-8 bg-slate-900 rounded-t-[3rem] p-8 flex flex-col items-center shadow-2xl">
                     <div className="w-12 h-1 bg-white/20 rounded-full mb-6"></div>
                     <p className="text-white/40 text-[10px] font-black uppercase tracking-widest mb-4">{t.phoneAiAnalyzing}</p>
                     <div className="flex items-end gap-1.5 h-12">
                        {[0.4, 0.7, 1.0, 0.6, 0.8, 0.5, 0.3, 0.9, 0.6, 0.4].map((h, i) => (
                          <div 
                            key={i} 
                            className="w-1 bg-teal-400/80 rounded-full animate-pulse" 
                            style={{ height: `${h * 100}%`, animationDelay: `${i * 100}ms` }}
                          ></div>
                        ))}
                     </div>
                  </div>
               </div>
            </div>

            {/* Floating Overlay Info */}
            <div className="absolute -right-8 top-1/3 bg-white/90 backdrop-blur-xl p-4 rounded-2xl border border-slate-200 shadow-xl max-w-[140px] z-40">
              <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">AI Status</p>
              <p className="text-[10px] font-black text-teal-600">Syncing Vitals...</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
