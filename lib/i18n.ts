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
      title: "Cookie-Einstellungen",
      text: "Wir verwenden technisch notwendige Cookies sowie – nur mit Ihrer Einwilligung – Google Analytics, um die Nutzung dieser Website zu verstehen und sie kontinuierlich zu verbessern.",
      accept: "Alle akzeptieren",
      decline: "Nur notwendige Cookies",
      settings: "Einstellungen",
      save: "Auswahl speichern",
      analytics: "Analyse-Cookies",
      necessary: "Notwendige Cookies",
      reopen: "Cookie-Einstellungen",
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
      title: "Cookie settings",
      text: "We use technically necessary cookies and – only with your consent – Google Analytics to understand how this website is used and continuously improve it.",
      accept: "Accept all",
      decline: "Necessary only",
      settings: "Settings",
      save: "Save selection",
      analytics: "Analytics cookies",
      necessary: "Necessary cookies",
      reopen: "Cookie settings",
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
      title: "Cilësimet e cookies",
      text: "Ne përdorim cookies teknikisht të nevojshme dhe – vetëm me pëlqimin tuaj – Google Analytics për të kuptuar përdorimin e faqes dhe për ta përmirësuar vazhdimisht.",
      accept: "Prano të gjitha",
      decline: "Vetëm të nevojshme",
      settings: "Cilësimet",
      save: "Ruaj zgjedhjen",
      analytics: "Cookies analitike",
      necessary: "Cookies të nevojshme",
      reopen: "Cilësimet e cookies",
    },
  },
} satisfies Record<Locale, Record<string, unknown>>;

export function getLocale(value: string | null | undefined): Locale {
  if (value === "en" || value === "sq" || value === "de") return value;
  return defaultLocale;
}
