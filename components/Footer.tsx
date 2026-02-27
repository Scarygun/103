
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, HandMetal } from 'lucide-react';
import { Translation } from '../types';
import { Logo } from './Logo';

interface FooterProps {
  t: Translation;
}

export const Footer: React.FC<FooterProps> = ({ t }) => {
  return (
    <footer className="bg-gray-200 pt-24 pb-12 text-slate-600">
      <div className="container mx-auto px-6">
        {/* Inclusivity Section */}
        <div className="bg-white border border-slate-200 rounded-[3rem] p-8 lg:p-16 mb-20 relative overflow-hidden group shadow-sm">
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500 blur-[150px] opacity-5 -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12">
            <div className="w-24 h-24 lg:w-32 lg:h-32 bg-teal-500 rounded-[2rem] flex items-center justify-center shadow-xl shadow-teal-500/20 shrink-0 group-hover:scale-105 transition-transform">
              <HandMetal className="text-white w-12 h-12 lg:w-16 lg:h-16" />
            </div>
            <div className="space-y-6 text-center lg:text-left">
              <h3 className="text-3xl lg:text-4xl font-black text-slate-900">{t.inclusivityTitle}</h3>
              <p className="text-xl leading-relaxed text-slate-600 font-medium">
                {t.inclusivityDesc}
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-1 space-y-8">
            <div className="flex items-center gap-3">
              <Logo size={44} />
              <span className="text-3xl font-black tracking-tight text-slate-900 uppercase">
                AIMED<span className="text-teal-600">X</span>
              </span>
            </div>
            <p className="text-slate-500 font-medium leading-relaxed">
              {t.footerSub}
            </p>
          </div>

          <div className="lg:col-span-2 grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <h4 className="text-slate-400 font-black uppercase text-xs tracking-[0.3em] mb-4">{t.contactLabel}</h4>
              <ul className="space-y-6">
                <li>
                  <a href={`mailto:${t.email}`} className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center group-hover:bg-teal-50 group-hover:text-teal-600 transition-colors border border-slate-200 shadow-sm">
                      <Mail size={18} />
                    </div>
                    <span className="font-bold text-slate-700 group-hover:text-teal-600 transition-colors">{t.email}</span>
                  </a>
                </li>
                <li>
                  <a href={`tel:${t.phone.replace(/\s/g, '')}`} className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center group-hover:bg-teal-50 group-hover:text-teal-600 transition-colors border border-slate-200 shadow-sm">
                      <Phone size={18} />
                    </div>
                    <span className="font-bold text-slate-700 group-hover:text-teal-600 transition-colors">{t.phone}</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-8">
              <h4 className="text-slate-400 font-black uppercase text-xs tracking-[0.3em] mb-4">{t.addressLabel}</h4>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0 border border-slate-200 shadow-sm">
                  <MapPin size={18} />
                </div>
                <span className="font-bold text-slate-700 leading-relaxed">
                  {t.address}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1 space-y-8">
            <h4 className="text-slate-400 font-black uppercase text-xs tracking-[0.3em] mb-4">{t.navigationLabel}</h4>
            <ul className="space-y-4 font-bold text-sm">
              <li><a href="#features" className="hover:text-teal-600 transition-colors">{t.features}</a></li>
              <li><a href="#how-it-works" className="hover:text-teal-600 transition-colors">{t.howItWorks}</a></li>
              <li><a href="#stats" className="hover:text-teal-600 transition-colors">{t.stats}</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm font-medium tracking-wide">
            © {new Date().getFullYear()} AIMEDX EMERGENCY SYSTEMS. {t.footerRights}
          </p>
          <div className="flex gap-8 text-xs font-black uppercase tracking-widest text-slate-400">
            <Link to="/private-policy" className="hover:text-slate-900 transition-colors">{t.privacyPolicy}</Link>
            <a href="#" className="hover:text-slate-900 transition-colors">{t.termsOfUse}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
