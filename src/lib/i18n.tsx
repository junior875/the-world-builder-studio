import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

type Lang = 'en' | 'pt';

interface I18nContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (en: string, pt: string) => string;
}

const I18nContext = createContext<I18nContextType>({
  lang: 'en',
  setLang: () => {},
  toggleLang: () => {},
  t: (en) => en,
});

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const getLangFromPath = (): Lang => {
    if (location.pathname.startsWith('/pt')) return 'pt';
    if (location.pathname.startsWith('/en')) return 'en';
    const browserLang = navigator.language.toLowerCase();
    return browserLang.startsWith('pt') ? 'pt' : 'en';
  };

  const [lang, setLangState] = useState<Lang>(getLangFromPath());

  useEffect(() => {
    const getLangFromCurrentPath = (): Lang => {
      if (location.pathname.startsWith('/pt')) return 'pt';
      if (location.pathname.startsWith('/en')) return 'en';
      const browserLang = navigator.language.toLowerCase();
      return browserLang.startsWith('pt') ? 'pt' : 'en';
    };
    
    const pathLang = getLangFromCurrentPath();
    if (pathLang !== lang) {
      setLangState(pathLang);
    }
  }, [location.pathname, lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    
    const title = lang === 'pt' 
      ? 'José Eduardo Izidoro Jr. — Engenheiro de Software & IA'
      : 'José Eduardo Izidoro Jr. — Software & AI Engineer';
    document.title = title;

    const description = lang === 'pt'
      ? 'Engenheiro de Soluções de IA e Software — LLMs, Agentes de IA, Sistemas Multi-agente, Cloud (AWS), IoT Embarcado. Co-fundador da HiveGrid.'
      : 'AI Solutions & Software Engineer — LLMs, AI Agents, Multi-agent Systems, Cloud (AWS), Embedded IoT. HiveGrid Co-founder.';
    
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', description);
    
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
    
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);
    
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute('content', title);
    
    const twitterDesc = document.querySelector('meta[name="twitter:description"]');
    if (twitterDesc) twitterDesc.setAttribute('content', description);
  }, [lang]);

  const setLang = useCallback((newLang: Lang) => {
    setLangState(newLang);
    const basePath = location.pathname.replace(/^\/(en|pt)/, '') || '/';
    const hash = location.hash;
    navigate(`/${newLang}${basePath === '/' ? '' : basePath}${hash}`, { replace: true });
  }, [navigate, location.pathname, location.hash]);

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'pt' : 'en');
  }, [lang, setLang]);

  const t = useCallback((en: string, pt: string) => lang === 'en' ? en : pt, [lang]);

  return (
    <I18nContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => useContext(I18nContext);
