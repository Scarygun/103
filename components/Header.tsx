
import React from 'react';
import { Download, Menu, X } from 'lucide-react';
import { Language, Translation } from '../types';
import { Logo } from './Logo';

interface HeaderProps {
  lang: Language;
  setLang: (l: Language) => void;
  t: Translation;
  scrolled: boolean;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({
  lang, setLang, t, scrolled, isMobileMenuOpen, setIsMobileMenuOpen, activeSection
}) => {
  const navItems = [
    { id: 'features', label: t.features },
    { id: 'how-it-works', label: t.howItWorks },
    { id: 'stats', label: t.stats },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
      scrolled ? 'py-3 bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm' : 'py-6 bg-transparent'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#hero" className="flex items-center gap-3 group">
          <Logo size={40} className="group-hover:rotate-6 transition-transform duration-300" />
          <span className="text-xl font-black tracking-tight text-slate-900 uppercase">
            AIMED<span className="text-teal-500">X</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-10">
          <nav className="flex gap-8 text-xs font-bold">
            {navItems.map((item) => (
              <a 
                key={item.id}
                href={`#${item.id}`} 
                className={`transition-all uppercase tracking-widest relative py-1 ${
                  activeSection === item.id 
                    ? 'text-teal-600' 
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-teal-500 rounded-full"></span>
                )}
              </a>
            ))}
          </nav>
          
          <div className="flex items-center gap-4 border-l border-slate-200 pl-8">
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
              {(['uz', 'ru', 'en'] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-black tracking-wider transition-all ${
                    lang === l 
                      ? 'bg-teal-500 text-white shadow-md' 
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <button className="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-xs font-black hover:bg-teal-600 transition-all active:scale-95 flex items-center gap-2">
              <Download size={14} />
              {t.downloadApp.toUpperCase()}
            </button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2 text-slate-900"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 p-6 flex flex-col gap-6 shadow-xl animate-in fade-in slide-in-from-top-4 duration-300">
          <nav className="flex flex-col gap-4 font-bold text-lg">
            {navItems.map((item) => (
              <a 
                key={item.id}
                href={`#${item.id}`} 
                onClick={() => setIsMobileMenuOpen(false)} 
                className={`py-2 border-b border-slate-100 transition-colors ${
                  activeSection === item.id ? 'text-teal-600' : 'text-slate-600'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-4 pt-4">
             <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{t.settingsLabel}</span>
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              {(['uz', 'ru', 'en'] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`flex-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    lang === l ? 'bg-teal-500 text-white shadow-sm' : 'text-slate-500'
                  }`}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black">{t.downloadApp}</button>
          </div>
        </div>
      )}
    </header>
  );
};
