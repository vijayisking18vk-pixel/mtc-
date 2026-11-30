'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'ta';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (localizedText?: { ta: string; en: string }) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // English is primary / default as requested by user
  const [lang, setLangState] = useState<Language>('en');

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('mtc_thaniga_lang') as Language | null;
      if (savedLang === 'en' || savedLang === 'ta') {
        setLangState(savedLang);
        document.documentElement.lang = savedLang;
      } else {
        setLangState('en');
        document.documentElement.lang = 'en';
      }
    } catch {
      // Storage access may be restricted
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    try {
      localStorage.setItem('mtc_thaniga_lang', newLang);
      document.documentElement.lang = newLang;
    } catch {
      // Storage access may be restricted
    }
  };

  const toggleLang = () => {
    const nextLang = lang === 'en' ? 'ta' : 'en';
    setLang(nextLang);
  };

  const t = (localizedText?: { ta: string; en: string }): string => {
    if (!localizedText) return '';
    if (lang === 'en') {
      return localizedText.en || localizedText.ta || '';
    }
    return localizedText.ta || localizedText.en || '';
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
