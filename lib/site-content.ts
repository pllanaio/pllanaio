import type { LucideIcon } from "lucide-react";
import { Code2, Layers3, Network, ShieldCheck, Sparkles, Workflow } from "lucide-react";

export const contactEmail = "info@pllana.io";

export const werkfolioUrls = {
  de: "https://werkfolio.pllana.io/",
  en: "https://werkfolio.pllana.io/en/",
  sq: "https://werkfolio.pllana.io/sq/",
} as const;

export const socialLinks = {
  instagram: "https://instagram.com/pllanaio",
  tiktok: "https://www.tiktok.com/@pllanaio",
  whatsapp: "https://api.whatsapp.com/send?phone=491727255810",
  linkedin: "https://de.linkedin.com/company/leon-pllana-it-solutions",
};

export type PartnerCompany = {
  name: string;
  logo?: string;
  logoSrcSet?: string;
  credit?: string;
  url?: string;
  width?: number;
  height?: number;
  offsetY?: number;
};

export const partnerCompanies: PartnerCompany[] = [
  { name: "Segnitz Bau", logo: "/partners/segnitz-bau.png", logoSrcSet: "/partners/segnitz-bau-384.webp 384w, /partners/segnitz-bau-595.webp 595w", url: "https://segnitzbau.de", width: 260, height: 150, offsetY: 0 },
  { name: "HVAC Chicago LLC", logo: "/partners/hvac-chicago.jpg", logoSrcSet: "/partners/hvac-chicago-384.webp 384w, /partners/hvac-chicago-640.webp 640w", url: "https://chicago-hvac.biz", width: 300, height: 150, offsetY: 0 },
  { name: "LeCom Sh.p.k", logo: "/partners/lecom.png", logoSrcSet: "/partners/lecom-384.webp 384w, /partners/lecom-510.webp 510w", url: "https://lecom-ks.com", width: 250, height: 150, offsetY: 0 },
  {
    name: "Night62 by SB Plotting Solutions",
    logo: "/partners/night62.svg",
    credit: "by SB Plotting Solutions",
    url: "https://night62.com/",
    width: 192,
    height: 77,
  },
];

export const siteNav = [
  { label: "Leistungen", href: "/leistungen" },
  { label: "Produkte", href: "/produkte" },
  { label: "Referenzen", href: "/referenzen" },
  { label: "Website-Check", href: "/website-check" },
  { label: "Kontakt", href: "/#kontakt" },
];

export const painPoints = [
  "Prozesse sind historisch gewachsen, aber nie bewusst gestaltet.",
  "Teams arbeiten mit Tools, die nicht miteinander sprechen.",
  "Entscheidungen entstehen aus Bauchgefühl statt Transparenz.",
  "IT löst Symptome, aber nicht die Ursache im Unternehmen.",
];

export const methodologySteps = [
  { number: "01", title: "Verstehen", copy: "Wir betrachten Geschäftsmodell, Menschen, Prozesse und bestehende Systeme." },
  { number: "02", title: "Analysieren", copy: "Wir identifizieren Ineffizienzen, Risiken, Medienbrüche und Potenziale." },
  { number: "03", title: "Optimieren", copy: "Bevor Technologie eingesetzt wird, vereinfachen wir Abläufe und Entscheidungen." },
  { number: "04", title: "Digitalisieren", copy: "Wir wählen die richtige Architektur: Cloud, Microsoft 365, Software, Schnittstellen oder KI." },
  { number: "05", title: "Automatisieren", copy: "Wiederkehrende Arbeit wird reduziert, Datenflüsse werden sauber verbunden." },
  { number: "06", title: "Begleiten", copy: "Nach dem Projekt beginnt die Partnerschaft: Betrieb, Verbesserung und Skalierung." },
];

export type Capability = { icon: LucideIcon; title: string; copy: string };

export const capabilities: Capability[] = [
  { icon: Layers3, title: "Digitalisierungsberatung", copy: "Strategie, Roadmaps und Priorisierung für digitale Unternehmensentwicklung." },
  { icon: Workflow, title: "Prozessanalyse & Automatisierung", copy: "Abläufe verstehen, vereinfachen, dokumentieren und automatisieren." },
  { icon: Network, title: "IT-Infrastruktur & Cloud", copy: "Skalierbare Architekturen für sichere, moderne und effiziente Arbeitsumgebungen." },
  { icon: ShieldCheck, title: "Cyber Security & Backup", copy: "Schutz, Monitoring, Wiederherstellbarkeit und Verantwortung im Betrieb." },
  { icon: Code2, title: "Software & API-Integration", copy: "Individuelle Lösungen, Schnittstellen und Systeme, die Prozesse wirklich abbilden." },
  { icon: Sparkles, title: "KI im Unternehmen", copy: "Pragmatische KI-Anwendungen, die Arbeit erleichtern statt Komplexität erhöhen." },
];

export const caseStudies = [
  { tag: "Mittelstand", title: "Von manuellen Abläufen zu klaren digitalen Prozessen.", copy: "Analyse gewachsener Excel- und E-Mail-Prozesse, Aufbau einer zentralen Microsoft-365-Struktur, Automatisierung wiederkehrender Freigaben." },
  { tag: "Dienstleister", title: "Mehr Transparenz zwischen Vertrieb, Projekt und Abrechnung.", copy: "Entwicklung einer Integrationslogik zwischen CRM, Projektmanagement und Dokumentation, damit Informationen dort entstehen, wo sie gebraucht werden." },
  { tag: "Produktion", title: "Sicherere Infrastruktur für langfristiges Wachstum.", copy: "Bewertung der bestehenden IT-Landschaft, Einführung von Backup-, Monitoring- und Security-Prozessen mit klaren Verantwortlichkeiten." },
];

export const faqs = [
  { question: "Bieten Sie klassische IT-Dienstleistungen an?", answer: "Ja, aber nicht isoliert. Infrastruktur, Cloud, Microsoft 365, Security oder Software werden immer aus dem Unternehmenskontext heraus geplant." },
  { question: "Arbeiten Sie mit kleinen Unternehmen oder nur mit Konzernen?", answer: "Die Unternehmensgröße ist nicht entscheidend. Entscheidend ist, ob Digitalisierung echten Mehrwert schaffen kann und eine langfristige Zusammenarbeit gewünscht ist." },
  { question: "Verkaufen Sie bestimmte Produkte oder Lizenzen?", answer: "Nein. Technologie folgt dem Prozess. Empfohlen wird, was zum Unternehmen, zur Strategie und zum Zielbild passt." },
  { question: "Wie beginnt eine Zusammenarbeit?", answer: "Mit einem Gespräch über Ziele, Prozesse, Herausforderungen und Potenziale. Erst danach entsteht eine sinnvolle technologische Empfehlung." },
];
