import type { Locale } from "../i18n";

// Shared commercial values. Changes should also be reflected in the offer template.
export const additionalHourlyRate = 100;
export const billingIncrementMinutes = 15;
export const servicePackages = [
  { id: "web", name: "Web Care", monthlyPrice: 199, serviceHours: 1.5 },
  { id: "workplace", name: "Workplace Care", monthlyPrice: 399, serviceHours: 3 },
  { id: "cloud", name: "Cloud & App Care", monthlyPrice: 499, serviceHours: 4 },
] as const;

// Fixed project prices specified by Leon; independent of recurring care fees.
export const projectOffers = [
  { id: "website", fixedPrice: 1500 },
  { id: "microsoft365", fixedPrice: 1000 },
  { id: "software", fixedPrice: null },
] as const;

// Reuse the formatter across cards and re-renders, creating only the selected locale.
const formatters: Partial<Record<Locale, Intl.NumberFormat>> = {};

export function formatEuro(locale: Locale, value: number) {
  formatters[locale] ??= new Intl.NumberFormat(locale);
  return `${formatters[locale].format(value)} €`;
}
