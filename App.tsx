
import React, { useState, useEffect, useMemo } from 'react';
import { Routes, Route } from 'react-router-dom';
import { translations } from './translations';
import { Language } from './types';

// Importing modular components
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { Stats } from './components/Stats';
import { DownloadCTA } from './components/DownloadCTA';
import { Footer } from './components/Footer';
import PrivatePolicyPage from './app/private-policy/page';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('uz');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const t = useMemo(() => translations[lang], [lang]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    
    // Switch to light mode by default
    document.documentElement.classList.remove('dark');
    
    const observerOptions = {
      root: null,
      rootMargin: '-150px 0px -150px 0px',
      threshold: 0.2
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const sections = ['hero', 'features', 'how-it-works', 'stats'];
    sections.forEach(id => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <Routes>
      <Route path="/private-policy" element={<PrivatePolicyPage />} />
      <Route path="/" element={
        <div className="min-h-screen bg-gray-200 text-slate-900 selection:bg-teal-100 selection:text-teal-900">
          <Header 
            lang={lang} 
            setLang={setLang} 
            t={t} 
            scrolled={scrolled} 
            isMobileMenuOpen={isMobileMenuOpen} 
            setIsMobileMenuOpen={setIsMobileMenuOpen}
            activeSection={activeSection}
          />
          
          <main>
            <Hero t={t} />
            <Features t={t} />
            <HowItWorks t={t} />
            <Stats t={t} theme="light" />
            <DownloadCTA t={t} />
          </main>

          <Footer t={t} />
        </div>
      } />
    </Routes>
  );
};

export default App;
