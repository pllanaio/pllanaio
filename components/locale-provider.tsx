"use client";

import { createContext, startTransition, useContext, useEffect, useMemo, useState } from "react";
import { defaultLocale, dictionary, getLocale, type Locale } from "@/lib/i18n";
import { pushDataLayer } from "@/lib/tracking";

type LocaleContextValue = {
  initialized: boolean;
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: typeof dictionary[Locale];
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [preferredLocale, setLocaleState] = useState<Locale | null>(null);
  const locale = preferredLocale ?? defaultLocale;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedLocale = params.get("lang");

    const preference = window.localStorage.getItem("pllana-locale");
    const saved = getLocale(preference);
    const browser = window.navigator.language.toLowerCase().split("-")[0];

    let initial: Locale;
    let source: "url" | "saved" | "browser";
    if (requestedLocale === "de" || requestedLocale === "en" || requestedLocale === "sq") {
      initial = requestedLocale;
      source = "url";
      window.localStorage.setItem("pllana-locale", initial);
    } else if (preference === saved) {
      initial = saved;
      source = "saved";
    } else if (browser === "en" || browser === "sq") {
      initial = browser;
      source = "browser";
    } else {
      startTransition(() => setLocaleState(defaultLocale));
      return;
    }

    // Let input and navigation take priority over the initial translation.
    startTransition(() => setLocaleState(initial));
    document.documentElement.lang = initial;
    pushDataLayer("language_init", { language: initial, source });
  }, []);

  const setLocale = (nextLocale: Locale) => {
    setLocaleState(nextLocale);
    window.localStorage.setItem("pllana-locale", nextLocale);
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
    () => ({ initialized: preferredLocale !== null, locale, setLocale, t: dictionary[locale] }),
    [locale, preferredLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used within LocaleProvider");
  return context;
}
