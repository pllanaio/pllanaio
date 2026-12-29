import { businessName, publisher, siteUrl, website } from "./page-seo";
import { serviceLinks } from "./services/catalog";
import { werkfolioUrls } from "./site-content";

export const homeTitle = `IT-Beratung & Digitalisierung | ${businessName}`;
export const homeDescription =
  "IT-Beratung für Unternehmen in Fürstenfeldbruck und München. Wir betreuen Microsoft 365, verbinden Ihre Software und automatisieren wiederkehrende Aufgaben.";

const serviceSchema = {
  "@type": "Service",
  "@id": `${siteUrl}/#service`,
  name: "Digitalisierung und IT-Beratung für Unternehmen",
  description: homeDescription,
  url: `${siteUrl}/leistungen`,
  provider: publisher,
  audience: { "@type": "BusinessAudience", audienceType: "Unternehmen" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    "@id": `${siteUrl}/#offers`,
    name: `Leistungen von ${businessName}`,
    itemListElement: serviceLinks.map(({ name, href }) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        "@id": `${siteUrl}${href}#service`,
        name,
        url: siteUrl + href,
        provider: publisher,
      },
    })),
  },
};

const webPageSchema = {
  "@type": "WebPage",
  "@id": `${siteUrl}/#webpage`,
  url: siteUrl,
  name: homeTitle,
  description: homeDescription,
  inLanguage: "de",
  isPartOf: website,
  publisher,
  about: publisher,
  mainEntity: { "@id": serviceSchema["@id"] },
  primaryImageOfPage: { "@type": "ImageObject", url: `${siteUrl}/og-image.png` },
  mentions: {
    "@id": `${werkfolioUrls.de}#software`,
    "@type": "SoftwareApplication",
    name: "Werkfolio",
    url: werkfolioUrls.de,
    mainEntityOfPage: { "@id": `${siteUrl}/produkte/werkfolio#webpage` },
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    provider: publisher,
  },
};

export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [serviceSchema, webPageSchema],
} as const;
