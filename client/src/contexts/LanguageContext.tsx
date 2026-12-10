import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Language, translations, Translations } from '@/lib/translations';
import { langueDuChemin } from '@/lib/langues';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  // Une adresse en /en/ impose l'anglais, des deux cotes : le pre-rendu
  // connait le chemin, le navigateur aussi. Le HTML servi et le HTML rendu
  // apres hydratation partent donc de la meme langue, sans effet de bord.
  const imposee = langueDuChemin(location);

  const [language, setLanguageState] = useState<Language>(imposee ?? 'fr');

  useEffect(() => {
    if (imposee) {
      // L'adresse fait foi. On ne consulte pas localStorage et on ne l'ecrit
      // pas : un visiteur qui arrive sur une page anglaise depuis une
      // recherche ne doit pas voir sa preference precedente reprendre la main.
      setLanguageState(imposee);
      document.documentElement.dir = 'ltr';
      document.documentElement.lang = imposee;
      return;
    }
    const saved = localStorage.getItem('nanoprotects-language') as Language;
    if (saved && ['fr', 'ar', 'es', 'en'].includes(saved)) {
      setLanguageState(saved);
      document.documentElement.dir = saved === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = saved;
    }
  }, [imposee]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('nanoprotects-language', lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
