import { breadcrumbs, pageMetadata, publisher, serializeJsonLd, siteUrl, website } from "@/lib/page-seo";
import { ServicePackages } from "@/components/service-packages";
import { serviceLinks } from "@/lib/services/catalog";

const url = `${siteUrl}/pakete`;
const title = "IT-Pakete & laufende Betreuung";
const description = "Web Care, Workplace Care, Cloud & App Care und individuelle Lösungen: transparente Pakete für laufende IT-Betreuung und digitale Weiterentwicklung.";

export const metadata = pageMetadata(title, description, url);

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: "de",
      publisher,
      isPartOf: website,
      mainEntity: { "@id": `${url}#packages` },
      breadcrumb: breadcrumbs([
        { name: "Startseite", url: siteUrl },
        { name: "Pakete", url },
      ]),
    },
    {
      "@type": "ItemList",
      "@id": `${url}#packages`,
      name: "IT-Betreuungspakete",
      itemListElement: serviceLinks.map(({ name, href }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@type": "Service", "@id": `${siteUrl}${href}#service`, name, url: siteUrl + href, provider: publisher },
      })),
    },
  ],
};

export default function PackagesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }} />
      <ServicePackages />
    </>
  );
}
