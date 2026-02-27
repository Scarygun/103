
import React from 'react';
import { Smartphone } from 'lucide-react';
import { Translation } from '../types';

interface DownloadCTAProps {
  t: Translation;
}

export const DownloadCTA: React.FC<DownloadCTAProps> = ({ t }) => {
  return (
    <section className="py-24 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="bg-gradient-to-br from-teal-600 to-teal-800 rounded-[4rem] p-12 lg:p-24 overflow-hidden relative shadow-3xl shadow-teal-950/50">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none"></div>
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
            <div className="max-w-2xl text-center lg:text-left space-y-8">
              <h2 className="text-5xl lg:text-7xl font-black text-white leading-tight">
                {t.ctaTitle}
              </h2>
              <p className="text-xl font-medium max-w-lg mx-auto lg:mx-0">
                <span className="text-teal-50/80">{t.ctaSub}</span>
              </p>
              <div className="flex flex-wrap gap-5 justify-center lg:justify-start">
                <button className="bg-white text-teal-700 px-10 py-5 rounded-[2rem] font-black text-lg shadow-xl hover:bg-slate-100 transition-all flex items-center gap-3 active:scale-95">
                  <Smartphone size={24} />
                  App Store
                </button>
                <button className="bg-slate-950 text-white px-10 py-5 rounded-[2rem] font-black text-lg shadow-xl hover:bg-slate-900 transition-all border border-white/10 active:scale-95">
                  <Smartphone size={24} />
                  Google Play
                </button>
              </div>
            </div>
            <div className="hidden lg:block relative group">
               <div className="absolute -inset-10 bg-white/10 blur-[100px] rounded-full animate-pulse"></div>
               <div className="relative z-10 p-4 bg-white/5 border border-white/20 rounded-[3rem] backdrop-blur-md">
                  <div className="w-56 h-56 flex items-center justify-center">
                     <Smartphone size={160} className="text-white/40 group-hover:scale-105 transition-transform duration-500" />
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
