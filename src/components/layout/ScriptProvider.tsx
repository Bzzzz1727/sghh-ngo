"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";

export type LanguageMode = "en" | "hi";

const STORAGE_KEY = "sghhf-lang";
const LANG_EVENT = "sghhf-lang-change";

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

function subscribeLang(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LANG_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANG_EVENT, callback);
  };
}

function getClientLang(): LanguageMode {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "hi" ? "hi" : "en";
  } catch {
    return "en";
  }
}

function getServerLang(): LanguageMode {
  return "en";
}

export function ScriptProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribeLang, getClientLang, getServerLang);

  useEffect(() => {
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.setAttribute("lang", lang);
  }, [lang]);

  const setLang = useCallback((mode: LanguageMode) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Storage unavailable (e.g. private mode); ignore gracefully
    }
    window.dispatchEvent(new Event(LANG_EVENT));
  }, []);

  const toggleLang = useCallback(() => {
    const next: LanguageMode = getClientLang() === "en" ? "hi" : "en";
    setLang(next);
  }, [setLang]);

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
