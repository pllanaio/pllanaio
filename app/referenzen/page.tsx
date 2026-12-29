import { breadcrumbs, pageMetadata, publisher, serializeJsonLd, siteUrl, website } from "@/lib/page-seo";
import { ArrowRight } from "lucide-react";
import { Callout, PageHero, PageShell, SectionLabel } from "@/components/interior";
import { PartnerLogoMarquee } from "@/components/partner-logo-marquee";
import { partnerCompanies } from "@/lib/site-content";

const url = `${siteUrl}/referenzen`;
const title = "Referenzen & Projektszenarien";
const description = "Referenzunternehmen und typische Projektszenarien aus Digitalisierung, Microsoft 365, Automatisierung, Software, Cloud und IT-Sicherheit.";

export const metadata = pageMetadata(title, description, url);

const scenarios = [
  { tag: "Prozesse & Microsoft 365", title: "Von manuellen Abläufen zu klaren digitalen Prozessen.", text: "Gewachsene Excel- und E-Mail-Abläufe werden analysiert, Zuständigkeiten geklärt und wiederkehrende Freigaben oder Datentransfers strukturiert digitalisiert." },
  { tag: "CRM & Integration", title: "Mehr Transparenz zwischen Vertrieb, Projekt und Abrechnung.", text: "Informationen aus CRM, Projektmanagement oder Dokumentation werden über Schnittstellen verbunden, damit Daten dort verfügbar sind, wo sie gebraucht werden." },
  { tag: "Cloud & Security", title: "Betriebssicherheit für wachsende Systeme.", text: "Bestehende Infrastruktur wird hinsichtlich Backup, Monitoring, Berechtigungen und Verantwortlichkeiten bewertet und schrittweise verbessert." },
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
          label="Referenzen"
          title="Mit wem wir"
          accent="arbeiten."
          description="Diese Unternehmen vertrauen uns bei der Digitalisierung ihrer Abläufe und der Betreuung ihrer IT."
          art="rings"
          actions={<a className="home-action" href="#kunden">Unsere Kunden <ArrowRight className="rotate-90" /></a>}
        />
        <section id="kunden" aria-label="Referenzunternehmen" className="client-logos">
          <PartnerLogoMarquee />
        </section>
        <section className="page-section home-width page-columns">
          <header>
            <SectionLabel>Praxisbeispiele</SectionLabel>
            <h2 className="page-title">Typische Projekte.</h2>
            <p className="page-copy">Die Beispiele zeigen typische Aufgaben in unserem Arbeitsalltag. Sie sind keinem einzelnen Kunden zugeordnet.</p>
          </header>
          <div className="page-rows">
            {scenarios.map((item, index) => (
              <article key={item.tag} data-scene="reveal">
                <span className="page-index" aria-hidden="true">0{index + 1}</span>
                <div>
                  <p className="mb-3 text-sm font-semibold text-muted-foreground">{item.tag}</p>
                  <h3>{item.title}</h3>
                  <p className="page-copy">{item.text}</p>
                </div>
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
