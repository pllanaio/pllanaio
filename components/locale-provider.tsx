"use client";

import { createContext, startTransition, useContext, useEffect, useMemo, useState } from "react";
import { defaultLocale, dictionary, getLocale, type Locale } from "@/lib/i18n";
import { pushDataLayer } from "@/lib/tracking";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: typeof dictionary[Locale];
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function remember(locale: Locale) {
  try { window.localStorage.setItem("pllana-locale", locale); } catch { /* Apply only for the current visit. */ }
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedLocale = params.get("lang");

    let preference = null;
    try { preference = window.localStorage.getItem("pllana-locale"); } catch { /* Storage is optional. */ }
    const saved = getLocale(preference);

    let initial: Locale;
    let source: "url" | "saved";
    if (requestedLocale === "de" || requestedLocale === "en" || requestedLocale === "sq") {
      initial = requestedLocale;
      source = "url";
      remember(initial);
    } else if (preference === saved) {
      initial = saved;
      source = "saved";
    } else {
      return;
    }

    // Let input and navigation take priority over the initial translation.
    startTransition(() => setLocaleState(initial));
    document.documentElement.lang = initial;
    pushDataLayer("language_init", { language: initial, source });
  }, []);

  const setLocale = (nextLocale: Locale) => {
    setLocaleState(nextLocale);
    remember(nextLocale);
    document.documentElement.lang = nextLocale;

    const url = new URL(window.location.href);
    if (nextLocale === defaultLocale) {
      url.searchParams.delete("lang");
    } else {
      url.searchParams.set("lang", nextLocale);
    }
    window.history.replaceState({}, "", url);

    pushDataLayer("language_change", { language: nextLocale });
  };

  const value = useMemo(
    () => ({ locale, setLocale, t: dictionary[locale] }),
    [locale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used within LocaleProvider");
  return context;
}
