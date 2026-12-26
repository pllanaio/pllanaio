import { werkfolioUrls } from "./site-content";

const siteUrl = "https://pllana.io";
export const homeTitle = "IT-Beratung & Digitalisierung | Leon Pllana IT-Solutions";
export const homeDescription =
  "IT-Beratung für Unternehmen in Fürstenfeldbruck und München. Wir betreuen Microsoft 365, verbinden Ihre Software und automatisieren wiederkehrende Aufgaben.";

const offerCatalogSchema = {
  "@type": "OfferCatalog",
  "@id": `${siteUrl}/#offers`,
  name: "Leistungen von Leon Pllana IT-Solutions",
  itemListElement: [
    "Digitalisierungsberatung",
    "Prozessanalyse und Prozessoptimierung",
    "IT-Strategie und technische Unternehmensberatung",
    "Microsoft 365 und Digital Workplace",
    "Cloud, IT-Infrastruktur und Cyber Security",
    "Backup und Monitoring",
    "Softwareentwicklung und API-Integration",
    "KI und Automatisierung im Unternehmen",
    "IT-Projektleitung und IT-Outsourcing",
  ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
};

const serviceSchema = {
  "@type": "Service",
  "@id": `${siteUrl}/#service`,
  name: "Strategische Digitalisierung und IT-Beratung für B2B-Unternehmen",
  serviceType: "Digitalisierungsberatung, IT-Strategie, Prozessoptimierung, Automatisierung und technische Unternehmensberatung",
  provider: { "@id": `${siteUrl}/#organization` },
  hasOfferCatalog: { "@id": `${siteUrl}/#offers` },
  areaServed: ["Deutschland", "Bayern", "München", "Fürstenfeldbruck", "Österreich", "Schweiz", "Europa"],
  audience: {
    "@type": "BusinessAudience",
    audienceType: "B2B-Unternehmen, Mittelstand, Startups, Familienunternehmen, Dienstleister, Produktion, Kanzleien, Agenturen und Unternehmensgruppen",
  },
  description:
    "Leon Pllana IT-Solutions analysiert Unternehmen, versteht Prozesse, identifiziert Ineffizienzen und entwickelt darauf aufbauend passende technologische Lösungen. Die Leistung richtet sich ausschließlich an B2B-Kunden.",
};

const webPageSchema = {
  "@type": "WebPage",
  "@id": `${siteUrl}/#webpage`,
  url: siteUrl,
  name: homeTitle,
  headline: "Digitale Systeme. Klare Prozesse.",
  description: homeDescription,
  inLanguage: ["de-DE", "en", "sq"],
  isPartOf: { "@id": `${siteUrl}/#website` },
  about: { "@id": `${siteUrl}/#organization` },
  mainEntity: { "@id": `${siteUrl}/#service` },
  primaryImageOfPage: { "@type": "ImageObject", url: `${siteUrl}/og-image.png` },
  mentions: {
    "@type": "SoftwareApplication",
    name: "Werkfolio",
    url: werkfolioUrls.de,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    provider: { "@id": `${siteUrl}/#organization` },
  },
};

export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [offerCatalogSchema, serviceSchema, webPageSchema],
};

