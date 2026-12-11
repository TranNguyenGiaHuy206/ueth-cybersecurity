import { useState, useCallback, useEffect } from 'react';
import vi from '../i18n/vi';
import en from '../i18n/en';

const dictionaries = { vi, en };

export function useLanguage() {
  const [lang, setLang] = useState('vi');

  useEffect(() => {
    document.documentElement.lang = lang;
    if (dictionaries[lang]?.pageTitle) {
      document.title = dictionaries[lang].pageTitle;
    }
  }, [lang]);

  const toggleLanguage = useCallback(() => {
    setLang((prev) => (prev === 'vi' ? 'en' : 'vi'));
  }, []);

  return {
    lang,
    setLang,
    toggleLanguage,
    t: dictionaries[lang],
  };
}
