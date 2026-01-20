import React from "react";
import { useTranslation } from "../context/TranslationContext";

export const LanguageSwitcher = () => {
  const { currentLanguage, setCurrentLanguage } = useTranslation();

  const languages = [
    { code: "en", name: "English" },
    { code: "ar", name: "Arabic" },
    { code: "zh", name: "Chinese" },
    { code: "tr", name: "Turkish" },
    { code: "es", name: "Spanish" },
    { code: "fr", name: "French" },
    { code: "de", name: "German" },
    { code: "ur", name: "Urdu" },
  ];

  return (
    <div className="fixed top-4 right-4 bg-white p-4 rounded-lg shadow-lg border z-50">
      <div className="text-sm font-semibold mb-2">Language:</div>
      <div className="grid grid-cols-2 gap-2">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => setCurrentLanguage(lang.code)}
            className={`px-3 py-1 text-xs rounded transition-colors ${
              currentLanguage === lang.code
                ? "bg-blue-500 text-white"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            {lang.name}
          </button>
        ))}
      </div>
    </div>
  );
};
