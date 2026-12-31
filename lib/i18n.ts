export type Locale = "de" | "en" | "sq";

export const locales: { code: Locale; label: string; short: string; flag: string }[] = [
  { code: "de", label: "Deutsch", short: "DE", flag: "🇩🇪" },
  { code: "en", label: "English", short: "EN", flag: "🇬🇧" },
  { code: "sq", label: "Shqip", short: "SQ", flag: "🇦🇱" },
];

export const defaultLocale: Locale = "de";

export const dictionary = {
  de: {
    products: "Produkte",
    nav: ["Leistungen", "Referenzen", "Website-Check", "Kontakt"],
    navigation: { main: "Hauptnavigation", footer: "Weitere Seiten", open: "Menü öffnen", close: "Menü schließen", services: "Leistungen anzeigen", serviceList: "Leistungsseiten" },
    websiteCheck: { footer: "Website-Check" },
    contactEyebrow: "Kontakt",
    legal: { imprint: "Impressum", privacy: "Datenschutz", terms: "AGB", cookies: "Cookie-Richtlinie" },
    cookie: {
      title: "Ihre Privatsphäre",
      text: "Wir speichern Ihre Einstellungen und verwenden notwendige Cookies. Nur mit Ihrer Zustimmung werten wir Seitenaufrufe und Klicks mit Google Analytics aus.",
      accept: "Statistik erlauben",
      decline: "Nur notwendige",
      settings: "Einstellungen",
      save: "Auswahl speichern",
      analytics: "Google Analytics",
      analyticsText: "Google erfasst Seitenaufrufe und Klicks mit pseudonymen Kennungen.",
      necessary: "Notwendige Cookies",
      necessaryText: "Immer aktiv für Ihre Auswahl, Sprache und Darstellung.",
      reopen: "Cookie-Einstellungen",
      change: "Sie können Ihre Auswahl jederzeit hier ändern oder Ihre Zustimmung widerrufen.",
      cancel: "Abbrechen",
      back: "Zurück",
      policy: "Cookies",
    },
  },
  en: {
    products: "Products",
    nav: ["Services", "References", "Website check", "Contact"],
    navigation: { main: "Main navigation", footer: "More pages", open: "Open menu", close: "Close menu", services: "Show services", serviceList: "Service pages" },
    websiteCheck: { footer: "Website check" },
    contactEyebrow: "Contact",
    legal: { imprint: "Imprint", privacy: "Privacy", terms: "Terms", cookies: "Cookie Policy" },
    cookie: {
      title: "Your privacy",
      text: "Essential cookies and local storage keep your preferences. We only use Google Analytics to measure page views and clicks with your consent.",
      accept: "Allow analytics",
      decline: "Essential only",
      settings: "Settings",
      save: "Save selection",
      analytics: "Google Analytics",
      analyticsText: "Google records page views and clicks using pseudonymous identifiers.",
      necessary: "Essential cookies",
      necessaryText: "Always active to remember your choice, language and theme.",
      reopen: "Cookie settings",
      change: "You can change your choice or withdraw consent here at any time.",
      cancel: "Cancel",
      back: "Back",
      policy: "Cookies",
    },
  },
  sq: {
    products: "Produktet",
    nav: ["Shërbimet", "Referencat", "Kontrolli i faqes", "Kontakt"],
    navigation: { main: "Navigimi kryesor", footer: "Faqe të tjera", open: "Hap menynë", close: "Mbyll menynë", services: "Shfaq shërbimet", serviceList: "Faqet e shërbimeve" },
    websiteCheck: { footer: "Kontrolli i faqes" },
    contactEyebrow: "Kontakt",
    legal: { imprint: "Impressum", privacy: "Privatësia", terms: "Kushtet", cookies: "Politika e Cookies" },
    cookie: {
      title: "Privatësia juaj",
      text: "Cookies të nevojshme dhe ruajtja lokale mbajnë mend cilësimet tuaja. Vetëm me pëlqimin tuaj përdorim Google Analytics për të analizuar vizitat dhe klikimet.",
      accept: "Lejo statistikat",
      decline: "Vetëm të nevojshme",
      settings: "Cilësimet",
      save: "Ruaj zgjedhjen",
      analytics: "Google Analytics",
      analyticsText: "Google regjistron vizitat dhe klikimet me identifikues pseudonimë.",
      necessary: "Cookies të nevojshme",
      necessaryText: "Gjithmonë aktive për zgjedhjen tuaj, gjuhën dhe pamjen.",
      reopen: "Cilësimet e cookies",
      change: "Mund ta ndryshoni zgjedhjen ose ta tërhiqni pëlqimin tuaj këtu në çdo kohë.",
      cancel: "Anulo",
      back: "Kthehu",
      policy: "Cookies",
    },
  },
} satisfies Record<Locale, Record<string, unknown>>;

export function getLocale(value: string | null | undefined): Locale {
  if (value === "en" || value === "sq" || value === "de") return value;
  return defaultLocale;
}
