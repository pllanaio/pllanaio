import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Accordion, Callout, PageHero, PageShell, SectionLabel } from "@/components/interior";

const siteUrl = "https://pllana.io";
const url = `${siteUrl}/faq`;
const title = "FAQ zu Digitalisierung & IT | Leon Pllana IT-Solutions";
const description = "Antworten auf häufige Fragen zu strategischer Digitalisierung, IT-Betreuung, Microsoft 365, Security, Backups, Automatisierung und Zusammenarbeit.";

const faqs = [
  { question: "Was bedeutet strategische Digitalisierung?", answer: "Strategische Digitalisierung beginnt mit Geschäftsprozessen und Zielen. Erst wenn klar ist, wo Zeit verloren geht, Risiken entstehen oder Transparenz fehlt, werden passende Technologien ausgewählt und priorisiert." },
  { question: "Bieten Sie klassische IT-Dienstleistungen an?", answer: "Ja. Microsoft 365, Cloud, Websites, Security, Backup, Software und laufende Betreuung gehören zum Leistungsportfolio. Diese Themen werden jedoch nicht isoliert, sondern im Kontext des Unternehmens und des gewünschten Ergebnisses geplant." },
  { question: "Muss ich bereits wissen, welche Software ich brauche?", answer: "Nein. Eine Beschreibung des Problems, des aktuellen Ablaufs und des gewünschten Ergebnisses reicht für den Einstieg. Die technische Lösung wird anschließend passend zum Prozess ausgewählt." },
  { question: "Können Sie auch mit einem bestehenden IT-Dienstleister zusammenarbeiten?", answer: "Ja. Bestehende Partner können weiterhin Betrieb oder Support übernehmen, während wir beispielsweise Prozessdigitalisierung, Automatisierung, Software, Integrationen oder einzelne Security-Themen ergänzen." },
  { question: "Wie beginnt eine Zusammenarbeit?", answer: "Mit einem Gespräch über Ausgangslage, Ziele, bestehende Systeme und Prioritäten. Daraus entsteht ein klar abgegrenzter nächster Schritt oder ein konkretes Angebot." },
  { question: "Wie gehen Sie mit IT-Security und Backups um?", answer: "Wir betrachten unter anderem Berechtigungen, MFA, Geräte, Backup, Wiederherstellung, Monitoring und Zuständigkeiten. Entscheidend ist nicht nur, dass Sicherungen existieren, sondern dass Wiederherstellung und Verantwortlichkeiten nachvollziehbar sind." },
  { question: "Gibt es feste Pakete für die laufende Betreuung?", answer: "Ja. Web Care, Workplace Care und Cloud & App Care bieten definierte Betreuungsrahmen. Individuelle Software-, Automatisierungs- und Integrationsvorhaben werden passend zum Projekt angeboten." },
  { question: "Was prüft der kostenlose Website-Check?", answer: "Der Website-Check bewertet öffentlich sichtbare technische Signale wie Performance, SEO-Grundlagen, Security-Header, Technologieindikatoren und weitere technische Merkmale. Er ist eine automatisierte Momentaufnahme und ersetzt keine vollständige fachliche oder rechtliche Prüfung." },
  { question: "Arbeiten Sie nur regional?", answer: "Nein. Viele Leistungen können remote erbracht werden. Für regionale Projekte und Vor-Ort-Termine ist Leon Pllana IT-Solutions im Raum Fürstenfeldbruck und München ansässig." },
];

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
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      url,
      name: title,
      inLanguage: "de",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "FAQ", item: url },
      ],
    },
  ],
};

export default function FAQPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <PageShell lang="de">
        <PageHero
          label="FAQ"
          title="Häufige Fragen"
          accent="zu IT-Projekten."
          description="Wie läuft ein Projekt ab? Was gehört zur Betreuung? Hier finden Sie Antworten zu unserer Arbeit und zum Website-Check."
          art="helix"
          actions={<a className="home-action" href="#fragen">Zu den Fragen <ArrowRight className="rotate-90" /></a>}
        />
        <section id="fragen" className="page-section home-width page-columns">
          <header>
            <SectionLabel>Zusammenarbeit</SectionLabel>
            <h2 className="page-title">Das fragen uns Unternehmen.</h2>
          </header>
          <Accordion items={faqs} />
        </section>
        <Callout
          title="Ihre Frage ist noch offen?"
          text="Schildern Sie uns kurz, woran Sie gerade arbeiten und wo Sie Unterstützung brauchen."
          label="Frage stellen"
          href="/#kontakt"
        />
      </PageShell>
    </>
  );
}
