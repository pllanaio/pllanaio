import type { Locale } from "../i18n";

// These fragments select the same views in all three versions of the demo.
export const featureIds = ["angebot", "kalender", "zeiten", "akte", "berichte", "ergebnis"] as const;
export type FeatureId = typeof featureIds[number];

type WerkfolioView = "ueberblick" | "mobil" | "ergebnis";

export function werkfolioImage(locale: Locale, view: WerkfolioView) {
  return `/werkfolio/${locale}/${view}.webp`;
}

// Keep the full-size image available for the zoom link. The German originals
// also have an intermediate size for high-density phone and tablet screens.
export function werkfolioSrcSet(locale: Locale, view: WerkfolioView) {
  const base = `/werkfolio/${locale}/${view}`;
  const full = werkfolioImage(locale, view);
  if (view === "mobil") return `${base}-195.webp 195w, ${full} 390w`;
  const retina = locale === "de" ? `${base}-1080.webp 1080w, ` : "";
  return `${base}-624.webp 624w, ${base}-small.webp 792w, ${retina}${full} 1440w`;
}

export const productsCopy = {
  de: {
    label: "Software",
    intro: "Wir entwickeln Software für Handwerksbetriebe, die ihre Aufträge im Büro planen und vor Ort ausführen.",
    description: "Vom ersten Angebot bis zur Nachkalkulation arbeiten Büro und Baustelle am selben Auftrag. Ihr Team erfasst Stunden und dokumentiert Zusatzarbeiten direkt vor Ort.",
    discover: "Werkfolio entdecken",
    overviewAlt: "Werkfolio zeigt laufende Projekte und Dokumente, die noch auf eine Unterschrift warten.",
    mobileAlt: "Mobile Ansicht der Bautagebücher",
    caption: "Beispielansicht mit Musterdaten",
  },
  en: {
    label: "Software",
    intro: "We build software for trades businesses that plan jobs in the office and carry them out on site.",
    description: "From the first quote to the final cost review, the office and the crew work on the same job. Your team can log hours and document extra work on site.",
    discover: "Explore Werkfolio",
    overviewAlt: "Werkfolio shows active jobs and documents awaiting a signature.",
    mobileAlt: "Site diaries on a phone",
    caption: "Preview with sample data",
  },
  sq: {
    label: "Softuer",
    intro: "Zhvillojmë softuer për bizneset artizanale që planifikojnë punën në zyrë dhe e kryejnë në terren.",
    description: "Nga oferta e parë deri te llogaritja e kostove përfundimtare, zyra dhe ekipi në kantier punojnë në të njëjtin projekt. Ekipi regjistron orët dhe dokumenton punët shtesë në terren.",
    discover: "Njihuni me Werkfolio",
    overviewAlt: "Werkfolio shfaq projektet aktive dhe dokumentet që presin nënshkrim.",
    mobileAlt: "Ditarët e kantierit në telefon",
    caption: "Pamje me të dhëna shembull",
  },
} as const;

type WerkfolioCopy = {
  intro: string;
  seeFeatures: string;
  visit: string;
  resultAlt: string;
  label: string;
  heading: string;
  features: Record<FeatureId, readonly [title: string, description: string]>;
  tryTitle: string;
  tryText: string;
  demo: string;
};

export const werkfolioCopy = {
  de: {
    intro: "Mit unserer Handwerkersoftware planen Sie Einsätze im Büro, erfassen Arbeitszeiten auf der Baustelle und sehen, was vom Auftrag übrig bleibt.",
    seeFeatures: "Funktionen ansehen",
    visit: "Zur Produktseite",
    resultAlt: "Werkfolio vergleicht Kosten und Erlöse für das Beispielprojekt Wohnhaus Bergstraße und zeigt die Marge.",
    label: "Funktionen",
    heading: "Vom Angebot bis zur Nachkalkulation",
    features: {
      angebot: ["Angebote", "Geben Sie Mengen, Einzelpreise und Rabatte ein. Werkfolio berechnet die Netto- und Bruttosumme."],
      kalender: ["Einsatzplanung", "Planen Sie im Teamkalender, wer wann auf welcher Baustelle arbeitet."],
      zeiten: ["Mobile Zeiterfassung", "Ihr Team erfasst Arbeitszeiten und Pausen am Handy. Für die Lohnabrechnung exportieren Sie die Stunden als CSV."],
      akte: ["Projektakte", "Finden Sie Aufgaben, Fotos und Dokumente direkt beim zugehörigen Auftrag."],
      berichte: ["Regieberichte", "Halten Sie Zusatzarbeiten vor Ort fest und lassen Sie den Bericht direkt auf der Baustelle unterschreiben."],
      ergebnis: ["Nachkalkulation", "Vergleichen Sie die gebuchten Erlöse mit den tatsächlichen Kosten für Personal, Material und Maschinen."],
    },
    tryTitle: "Werkfolio ausprobieren",
    tryText: "Testen Sie die Demo mit Musterdaten. Sie brauchen dafür kein Konto.",
    demo: "Demo öffnen",
  },
  en: {
    intro: "Werkfolio helps tradespeople schedule crews in the office, log hours on site and see how much each job earns.",
    seeFeatures: "View features",
    visit: "Visit product site",
    resultAlt: "Werkfolio compares costs and revenue for a sample housing project and shows the profit margin.",
    label: "Features",
    heading: "From the first quote to the final job cost",
    features: {
      angebot: ["Quotes", "Enter quantities, unit prices and discounts. Werkfolio calculates the totals before and after tax."],
      kalender: ["Crew scheduling", "Use the team calendar to plan who works at each site and when."],
      zeiten: ["Mobile time tracking", "Crews record hours and breaks on their phones. Export timesheets as CSV files for payroll."],
      akte: ["Job file", "Find tasks, photos and documents together in the file for each job."],
      berichte: ["Work reports", "Record extra work as it happens and get the report signed on site."],
      ergebnis: ["Job costing", "Compare recorded revenue with actual labour, material and equipment costs."],
    },
    tryTitle: "Try Werkfolio",
    tryText: "Explore the demo with sample data. No account required.",
    demo: "Open demo",
  },
  sq: {
    intro: "Me Werkfolio planifikoni ekipet në zyrë, regjistroni orët e punës në kantier dhe shihni sa fitoni nga secili projekt.",
    seeFeatures: "Shihni funksionet",
    visit: "Faqja e produktit",
    resultAlt: "Werkfolio krahason kostot dhe të ardhurat e një projekti shembull dhe tregon marzhin e fitimit.",
    label: "Funksionet",
    heading: "Nga oferta deri te kostot përfundimtare",
    features: {
      angebot: ["Ofertat", "Vendosni sasitë, çmimet për njësi dhe zbritjet. Werkfolio llogarit shumën neto dhe bruto."],
      kalender: ["Planifikimi i ekipit", "Në kalendarin e ekipit planifikoni kush punon në cilin kantier dhe kur."],
      zeiten: ["Orët e punës", "Ekipi regjistron orët dhe pushimet në telefon. Për llogaritjen e pagave, eksportoni orët në formatin CSV."],
      akte: ["Dosja e projektit", "Detyrat, fotot dhe dokumentet i gjeni së bashku në dosjen e secilit projekt."],
      berichte: ["Raportet e punës", "Dokumentoni punët shtesë dhe merrni nënshkrimin për raportin direkt në kantier."],
      ergebnis: ["Kostot e projektit", "Krahasoni të ardhurat e regjistruara me kostot reale të punës, materialeve dhe makinerive."],
    },
    tryTitle: "Provoni Werkfolio",
    tryText: "Eksploroni demon me të dhëna shembull. Nuk keni nevojë për llogari.",
    demo: "Hapni demon",
  },
} as const satisfies Record<Locale, WerkfolioCopy>;
