import { breadcrumbs, pageMetadata, publisher, siteUrl, website } from "../page-seo";
import { werkfolioUrls } from "../site-content";
import { featureIds, werkfolioCopy, werkfolioImage } from "./content";

const productsUrl = `${siteUrl}/produkte`;
const detailUrl = `${productsUrl}/werkfolio`;
const productsTitle = "Produkte für Handwerksbetriebe";
const detailTitle = "Werkfolio – Handwerkersoftware";
const productsDescription = "Entdecken Sie Werkfolio von Leon Pllana IT-Solutions. Die Software verbindet Auftragsplanung im Büro mit Zeiterfassung und Dokumentation auf der Baustelle.";
const detailDescription = "Mit Werkfolio Angebote kalkulieren, Einsätze planen und Projekte nachkalkulieren. Lernen Sie sechs Funktionen kennen und testen Sie die Demo ohne Anmeldung.";

export const productsMetadata = pageMetadata(productsTitle, productsDescription, productsUrl);
export const werkfolioMetadata = pageMetadata(detailTitle, detailDescription, detailUrl);

const path = [{ name: "Startseite", url: siteUrl }, { name: "Produkte", url: productsUrl }];
const softwareId = `${werkfolioUrls.de}#software`;

export const productsSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${productsUrl}#webpage`,
  url: productsUrl,
  name: productsTitle,
  description: productsDescription,
  inLanguage: "de",
  publisher,
  isPartOf: website,
  breadcrumb: breadcrumbs(path),
  mainEntity: {
    "@type": "ItemList",
    itemListElement: [{ "@type": "ListItem", position: 1, name: "Werkfolio", url: detailUrl, item: { "@id": softwareId } }],
  },
};

export const werkfolioSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${detailUrl}#webpage`,
  url: detailUrl,
  name: detailTitle,
  description: detailDescription,
  inLanguage: "de",
  publisher,
  isPartOf: website,
  breadcrumb: breadcrumbs([...path, { name: "Werkfolio", url: detailUrl }]),
  mainEntity: {
    "@type": "SoftwareApplication",
    "@id": softwareId,
    name: "Werkfolio",
    mainEntityOfPage: { "@id": `${detailUrl}#webpage` },
    url: werkfolioUrls.de,
    description: werkfolioCopy.de.intro,
    provider: publisher,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    screenshot: siteUrl + werkfolioImage("de", "ergebnis"),
    featureList: featureIds.map((id) => werkfolioCopy.de.features[id][0]),
  },
};
