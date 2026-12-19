"use client";

import { locales } from "@/lib/i18n";
import { useLocale } from "@/components/locale-provider";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale } = useLocale();

  if (compact) {
    return (
      <label className="home-language">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="12" cy="12" r="10" /><ellipse cx="12" cy="12" rx="4.25" ry="10" /><path d="M2 12h20" />
        </svg>
        <span aria-hidden="true">{locale.toUpperCase()}</span>
        <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" stroke="currentColor" strokeWidth="1.6" fill="none"><path d="m3 6 5 5 5-5" /></svg>
        <select
          value={locale}
          aria-label={{ de: "Sprache auswählen", en: "Select language", sq: "Zgjidh gjuhën" }[locale]}
          onChange={(event) => setLocale(event.target.value as typeof locale)}
        >
          {locales.map((item) => <option key={item.code} value={item.code}>{item.label}</option>)}
        </select>
      </label>
    );
  }
  return (
    <label className="flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-2 text-xs font-medium text-muted-foreground backdrop-blur transition hover:text-foreground">
      <span aria-hidden="true">🌐</span>
      <span className="sr-only">Sprache auswählen</span>
      <select
        value={locale}
        onChange={(event) => setLocale(event.target.value as typeof locale)}
        className="bg-transparent text-xs font-medium outline-none"
        aria-label="Sprache auswählen"
      >
        {locales.map((item) => (
          <option key={item.code} value={item.code}>
            {item.flag} {item.short}
          </option>
        ))}
      </select>
    </label>
  );
}
