import { breadcrumbs, pageMetadata, publisher, serializeJsonLd, siteUrl, website } from "@/lib/page-seo";
import { Callout, PageHero, PageShell } from "@/components/interior";
import { PartnerLogoMarquee } from "@/components/partner-logo-marquee";
import { partnerCompanies } from "@/lib/site-content";

const url = `${siteUrl}/referenzen`;
const title = "Referenzen & Projektszenarien";
const description = "Referenzunternehmen und typische Projektszenarien aus Digitalisierung, Microsoft 365, Automatisierung, Software, Cloud und IT-Sicherheit.";

export const metadata = pageMetadata(title, description, url);

const scenarios = [
  { title: "Freigaben in Microsoft 365", text: "Eine Anfrage geht direkt an die zuständige Person. Das Team sieht den Status, ohne Excel-Listen und E-Mails abzugleichen." },
  { title: "Kundendaten aus dem CRM", text: "Eine Schnittstelle überträgt Kundendaten aus dem Vertrieb ins Projekt und in die Abrechnung." },
  { title: "Datensicherung in der Cloud", text: "Wir prüfen, wer auf Sicherungen zugreifen darf, und testen gemeinsam mit dem Team die Wiederherstellung." },
];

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
      mainEntity: { "@id": `${url}#clients` },
      breadcrumb: breadcrumbs([
        { name: "Startseite", url: siteUrl },
        { name: "Referenzen", url },
      ]),
    },
    {
      "@type": "ItemList",
      "@id": `${url}#clients`,
      name: "Referenzunternehmen",
      itemListElement: partnerCompanies.map((partner, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: { "@type": "Organization", name: partner.name, ...(partner.url ? { url: partner.url } : {}) },
      })),
    },
  ],
};

export default function ReferencesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }} />
      <PageShell lang="de">
        <PageHero
          title="Mit wem wir"
          accent="arbeiten."
          description="Diese Unternehmen vertrauen uns bei der Digitalisierung ihrer Abläufe und der Betreuung ihrer IT."
          art="rings"
          actions={<a className="home-action" href="#kunden">Unsere Kunden</a>}
        />
        <section id="kunden" aria-label="Referenzunternehmen" className="client-logos">
          <PartnerLogoMarquee />
        </section>
        <section className="page-section home-width page-columns">
          <header>
            <h2 className="page-title">Projektbeispiele</h2>
            <p className="page-copy">Diese Beispiele beschreiben typische Aufgaben und sind keinem einzelnen Kunden zugeordnet.</p>
          </header>
          <div className="page-rows">
            {scenarios.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p className="page-copy">{item.text}</p>
              </article>
            ))}
          </div>
        </section>
        <Callout
          title="Was planen Sie?"
          text="Beschreiben Sie Ihr Ziel. Wir klären gemeinsam, welcher nächste Schritt sinnvoll ist."
          label="Vorhaben besprechen"
          href="/#kontakt"
        />
      </PageShell>
    </>
  );
}
