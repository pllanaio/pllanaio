import { WebsiteCheckPageContent } from "@/components/website-check/website-check-page-content";
import { breadcrumbs, pageMetadata, publisher, questions, serializeJsonLd, siteUrl, website } from "@/lib/page-seo";
import { websiteCheckTranslations } from "@/lib/website-check/i18n";

const url = `${siteUrl}/website-check`;
const title = "Kostenloser Website-Check für Unternehmen";
const description = "Prüfen Sie Ladezeit, SEO, Barrierefreiheit und technische Qualität Ihrer Website. Sie erhalten eine kostenlose Auswertung mit konkreten Empfehlungen.";

export const metadata = pageMetadata(title, description, url);

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${url}#webpage`,
  name: title,
  url,
  description,
  inLanguage: "de",
  publisher,
  isPartOf: website,
  breadcrumb: breadcrumbs([
    { name: "Startseite", url: siteUrl },
    { name: "Website-Check", url },
  ]),
  hasPart: questions(websiteCheckTranslations.de.faq.items.map(([question, answer]) => ({ question, answer }))),
  mainEntity: {
    "@type": "WebApplication",
    "@id": `${url}#app`,
    name: "Kostenloser Website-Check",
    url,
    provider: publisher,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    featureList: websiteCheckTranslations.de.scope.cards.map(([name]) => name),
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  },
};

export default function WebsiteCheckPage() {
  return (
    <>
      <WebsiteCheckPageContent />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(pageSchema) }} />
    </>
  );
}
