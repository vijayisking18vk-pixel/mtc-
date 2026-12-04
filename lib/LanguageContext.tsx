'use client';

import React, { createContext, useContext, useEffect, useCallback, useSyncExternalStore } from 'react';

export type Language = 'en' | 'ta';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (localizedText?: { ta: string; en: string }) => string;
}

const LANG_STORAGE_KEY = 'mtc_thaniga_lang';
const LANG_CHANGE_EVENT = 'mtc-lang-change';

const subscribeToLang = (callback: () => void) => {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('storage', callback);
  window.addEventListener(LANG_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(LANG_CHANGE_EVENT, callback);
  };
};

const getLangSnapshot = (): Language => {
  try {
    const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
    return savedLang === 'ta' ? 'ta' : 'en';
  } catch {
    return 'en';
  }
};

const getServerLangSnapshot = (): Language => 'en';

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribeToLang, getLangSnapshot, getServerLangSnapshot);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((newLang: Language) => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, newLang);
      document.documentElement.lang = newLang;
      window.dispatchEvent(new Event(LANG_CHANGE_EVENT));
    } catch {
      // Storage access may be restricted
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'ta' : 'en');
  }, [lang, setLang]);

  const t = useCallback(
    (localizedText?: { ta: string; en: string }): string => {
      if (!localizedText) return '';
      if (lang === 'en') {
        return localizedText.en || localizedText.ta || '';
      }
      return localizedText.ta || localizedText.en || '';
    },
    [lang]
  );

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
