import type { Metadata } from "next";
import { ServicePackages } from "@/components/service-packages";
import { servicePackages } from "@/lib/service-packages";

const siteUrl = "https://pllana.io";
const url = `${siteUrl}/pakete`;
const title = "IT-Pakete & laufende Betreuung | Leon Pllana IT-Solutions";
const description = "Web Care, Workplace Care, Cloud & App Care und individuelle Lösungen: transparente Pakete für laufende IT-Betreuung und digitale Weiterentwicklung.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "Leon Pllana IT-Solutions", locale: "de_DE", type: "website", images: [{ url: `${siteUrl}/og-image.png`, width: 1200, height: 630, alt: "Leon Pllana IT-Solutions" }] },
  twitter: { card: "summary_large_image", title, description, images: [`${siteUrl}/og-image.png`] },
};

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
      publisher: { "@id": `${siteUrl}/#organization` },
      mainEntity: { "@id": `${url}#packages` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    {
      "@type": "ItemList",
      "@id": `${url}#packages`,
      name: "IT-Betreuungspakete",
      itemListElement: servicePackages.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@type": "Service", name: item.name, provider: { "@id": `${siteUrl}/#organization` } },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Pakete", item: url },
      ],
    },
  ],
};

export default function PackagesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <ServicePackages />
    </>
  );
}
