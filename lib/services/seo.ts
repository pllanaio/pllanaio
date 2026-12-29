import type { Metadata, MetadataRoute } from "next";
import { breadcrumbs, pageMetadata, publisher, questions, siteUrl, website } from "../page-seo";
import { serviceLinks } from "./catalog";
import type { ServicePage } from "./types";

const overviewUrl = `${siteUrl}/leistungen`;
const overviewTitle = "IT-Leistungen für KMU in München und Umgebung";
const overviewDescription =
  "Website-Erstellung und Wartung, Microsoft 365 mit Intune, Cloud-Betreuung und individuelle Software: IT-Leistungen für KMU in München und 50 km Umland.";

export const servicesOverviewMetadata = pageMetadata(overviewTitle, overviewDescription, overviewUrl);

export function getServiceMetadata(service: ServicePage): Metadata {
  // Detail copy includes a package suffix. Keep a single brand in search titles.
  const [title] = service.copy.de.seoTitle.split(" | ");
  return pageMetadata(title, service.copy.de.seoDescription, `${siteUrl}${service.href}`);
}

export function getServiceStructuredData(service: ServicePage) {
  const url = `${siteUrl}${service.href}`;
  const serviceId = `${url}#service`;
  const pageId = `${url}#webpage`;
  const breadcrumbId = `${url}#breadcrumb`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": serviceId,
        name: service.name,
        serviceType: service.copy.de.heading,
        description: service.copy.de.intro,
        url,
        provider: publisher,
        areaServed: { "@type": "Place", name: "München und 50 km Umland" },
        mainEntityOfPage: { "@id": pageId },
      },
      {
        "@type": "WebPage",
        "@id": pageId,
        url,
        name: service.copy.de.seoTitle,
        description: service.copy.de.seoDescription,
        inLanguage: "de",
        mainEntity: { "@id": serviceId },
        hasPart: questions(service.copy.de.faqs),
        publisher,
        isPartOf: website,
        breadcrumb: { "@id": breadcrumbId },
      },
      {
        "@id": breadcrumbId,
        ...breadcrumbs([
          { name: "Startseite", url: siteUrl },
          { name: "Leistungen", url: overviewUrl },
          { name: service.name, url },
        ]),
      },
    ],
  } as const;
}

export function getServicesOverviewStructuredData() {
  const listId = `${overviewUrl}#services`;
  const breadcrumbId = `${overviewUrl}#breadcrumb`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${overviewUrl}#webpage`,
        url: overviewUrl,
        name: overviewTitle,
        description: overviewDescription,
        inLanguage: "de",
        publisher,
        isPartOf: website,
        mainEntity: { "@id": listId },
        breadcrumb: { "@id": breadcrumbId },
      },
      {
        "@type": "ItemList",
        "@id": listId,
        name: "IT-Leistungen für Unternehmen",
        numberOfItems: serviceLinks.length,
        itemListElement: serviceLinks.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Service",
            "@id": `${siteUrl}${service.href}#service`,
            name: service.name,
            url: `${siteUrl}${service.href}`,
          },
        })),
      },
      {
        "@id": breadcrumbId,
        ...breadcrumbs([
          { name: "Startseite", url: siteUrl },
          { name: "Leistungen", url: overviewUrl },
        ]),
      },
    ],
  } as const;
}

export function getServiceSitemapEntries(): MetadataRoute.Sitemap {
  // No lastModified date is asserted without a known content revision date.
  return [
    { url: overviewUrl, changeFrequency: "monthly", priority: 0.9 },
    ...serviceLinks.map((service) => ({
      url: `${siteUrl}${service.href}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}

export { serializeJsonLd } from "../page-seo";
