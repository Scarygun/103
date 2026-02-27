
import React from 'react';

export type Language = 'uz' | 'ru' | 'en';

export interface Translation {
  heroTitle: string;
  heroSub: string;
  downloadApp: string;
  features: string;
  featuresSub: string;
  howItWorks: string;
  howItWorksSub: string;
  stats: string;
  statsSub: string;
  contact: string;
  aiTriage: string;
  aiTriageDesc: string;
  dmed: string;
  dmedDesc: string;
  tracking: string;
  trackingDesc: string;
  responseTime: string;
  responseTimeDesc: string;
  footerRights: string;
  inclusivityTitle: string;
  inclusivityDesc: string;
  email: string;
  phone: string;
  address: string;
  addressLabel: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  ctaTitle: string;
  ctaSub: string;
  footerSub: string;
  contactLabel: string;
  navigationLabel: string;
  settingsLabel: string;
  privacyPolicy: string;
  termsOfUse: string;
  // Phone Mockup translations
  phoneEmergencySystem: string;
  phoneHelpTitle: string;
  phoneSosLabel: string;
  phoneSosSub: string;
  phoneRequestButton: string;
  phoneSlideLabel: string;
  phoneAiAnalyzing: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}
