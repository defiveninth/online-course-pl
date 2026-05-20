"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { ChevronDown, Globe } from "lucide-react";
import { translations, type Locale } from "@/lib/translations";

interface LanguageContextProps {
  locale: Locale;
  setLocale: (lang: Locale) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextProps | null>(null);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("kz");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("preferred-locale") as Locale;
    if (saved && (saved === "kz" || saved === "ru" || saved === "en")) {
      setLocaleState(saved);
      document.documentElement.lang = saved === "kz" ? "kk" : saved;
    } else {
      document.documentElement.lang = "kk";
    }
    setMounted(true);
  }, []);

  const setLocale = useCallback((lang: Locale) => {
    setLocaleState(lang);
    localStorage.setItem("preferred-locale", lang);
    document.documentElement.lang = lang === "kz" ? "kk" : lang;
  }, []);

  const t = useCallback(
    (key: string): string => {
      const entry = translations[key];
      if (!entry) return key;
      return entry[locale] || entry["kz"] || key;
    },
    [locale]
  );

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {mounted ? children : <div style={{ visibility: "hidden" }}>{children}</div>}
    </LanguageContext.Provider>
  );
}

const LANGUAGES = [
  { code: "kz" as const, label: "Қазақша", short: "KAZ" },
  { code: "ru" as const, label: "Русский", short: "RUS" },
  { code: "en" as const, label: "English", short: "ENG" },
];

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleClose = () => setIsOpen(false);
    window.addEventListener("click", handleClose);
    return () => window.removeEventListener("click", handleClose);
  }, [isOpen]);

  const activeLang = LANGUAGES.find((l) => l.code === locale) || LANGUAGES[0];

  return (
    <div className="relative inline-block text-left" onClick={(e) => e.stopPropagation()}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 rounded-lg border border-border bg-card/65 backdrop-blur-md px-2.5 py-1.5 text-xs font-semibold text-foreground transition-all hover:bg-muted/80 hover:border-primary/30"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <Globe className="h-3.5 w-3.5 text-primary animate-pulse" />
        <span>{activeLang.short}</span>
        <ChevronDown className={`h-3 w-3 text-muted-foreground transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-1.5 w-32 origin-top-right rounded-xl border border-border bg-card p-1 shadow-xl animate-in fade-in slide-in-from-top-1 duration-150 z-50">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => {
                setLocale(lang.code);
                setIsOpen(false);
              }}
              className={`w-full rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition-all ${
                locale === lang.code
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
