'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { Language, translations } from '@/lib/i18n';

// Use the Spanish shape as canonical type — both languages share the same structure
type TranslationT = typeof translations['es'];

type LanguageContextType = {
  lang: Language;
  toggle: () => void;
  t: TranslationT;
};

const LanguageContext = createContext<LanguageContextType>({
  lang: 'es',
  toggle: () => {},
  t: translations.es,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('es');

  const toggle = () => setLang((l) => (l === 'es' ? 'en' : 'es'));
  // Cast needed because both languages share identical structure but different string literals
  const t = translations[lang] as TranslationT;

  return (
    <LanguageContext.Provider value={{ lang, toggle, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
