"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type LanguageMode = "en" | "hi";

interface LanguageContextValue {
  lang: LanguageMode;
  script: LanguageMode;
  toggleLang: () => void;
  toggleScript: () => void;
  setLang: (mode: LanguageMode) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  script: "en",
  toggleLang: () => {},
  toggleScript: () => {},
  setLang: () => {},
});

export function ScriptProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<LanguageMode>("en");

  useEffect(() => {
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.setAttribute("lang", lang);
  }, [lang]);

  const toggleLang = () => {
    setLang((prev) => (prev === "en" ? "hi" : "en"));
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        script: lang,
        toggleLang,
        toggleScript: toggleLang,
        setLang,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function useScriptMode() {
  return useContext(LanguageContext);
}
