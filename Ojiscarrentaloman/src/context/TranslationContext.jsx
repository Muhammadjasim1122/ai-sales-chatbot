import React, { createContext, useContext, useState } from 'react';

const TranslationContext = createContext();

export const TranslationProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [cache, setCache] = useState({});
  const [isTranslating, setIsTranslating] = useState(false);

  const translate = async (text, targetLang) => {
    if (targetLang === 'en') return text;
    if (!text || text.trim().length < 2) return text;
    
    const cacheKey = `${text}_${targetLang}`;
    if (cache[cacheKey]) {
      return cache[cacheKey];
    }

    try {
      const response = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|${targetLang}`
      );
      
      const data = await response.json();
      
      if (data.responseStatus === 200) {
        const translatedText = data.responseData.translatedText;
        
        setCache(prev => ({
          ...prev,
          [cacheKey]: translatedText
        }));
        
        return translatedText;
      }
      
      return text;
    } catch (error) {
      console.error('Translation failed:', error);
      return text;
    }
  };

  const value = {
    currentLanguage,
    setCurrentLanguage,
    translate,
    cache,
    isTranslating,
    setIsTranslating
  };

  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error('useTranslation must be used within TranslationProvider');
  }
  return context;
};