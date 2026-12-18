import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Locale } from '../config/site';
import { translations, type Translation } from '../i18n/translations';

interface LanguageContextValue {
  lang: Locale;
  dir: 'rtl' | 'ltr';
  isRTL: boolean;
  t: Translation;
  setLang: (lang: Locale) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);
const STORAGE_KEY = 'ayrik-lang';

function getInitialLang(): Locale {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'fa') return saved;
  } catch {
    // Storage can be blocked in private mode; Persian remains the default.
  }
  return 'fa';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Locale>(getInitialLang);
  const dir: 'rtl' | 'ltr' = lang === 'fa' ? 'rtl' : 'ltr';
  const t = translations[lang];

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
    document.title = t.meta.title;

    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', t.meta.description);

    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors.
    }
  }, [lang, dir, t]);

  const setLang = useCallback((next: Locale) => setLangState(next), []);
  const toggleLang = useCallback(() => setLangState((current) => (current === 'fa' ? 'en' : 'fa')), []);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, dir, isRTL: dir === 'rtl', t, setLang, toggleLang }),
    [lang, dir, t, setLang, toggleLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider');
  return context;
}
