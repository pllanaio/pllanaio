"use client";

import { ChevronDown, Globe } from "lucide-react";
import { locales } from "@/lib/i18n";
import { useLocale } from "@/components/locale-provider";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale } = useLocale();

  if (compact) {
    return (
      <label className="home-language">
        <Globe size={20} aria-hidden="true" />
        <span aria-hidden="true">{locale.toUpperCase()}</span>
        <ChevronDown size={14} aria-hidden="true" />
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
      <Globe size={16} aria-hidden="true" />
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
