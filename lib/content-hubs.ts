import { breadcrumbs, pageMetadata, publisher, siteUrl, website } from "./page-seo";
export { serializeJsonLd } from "./page-seo";

export type HubItem = { title: string; text: string };
export type HubSection = { title: string; intro?: string; items: readonly HubItem[] };
export type HubContent = {
  slug: string;
  eyebrow: string;
  title: string;
  accent: string;
  art: "helix" | "knot" | "cube" | "arch";
  introLink: string;
  description: string;
  summary: string;
  sections: readonly HubSection[];
  ctaTitle: string;
  ctaText: string;
  ctaLabel: string;
  ctaHref: string;
  related: readonly { label: string; href: string }[];
};

export const hubs = {
  "strategische-digitalisierung": {
    slug: "strategische-digitalisierung",
    eyebrow: "Strategische Digitalisierung",
    title: "Abläufe",
    accent: "vereinfachen.",
    art: "helix",
    introLink: "Beispiele ansehen",
    description: "Strategische Digitalisierung: Prozesse verstehen, Potenziale priorisieren und passende Technologien nachhaltig umsetzen.",
    summary: "Ihr Team überträgt Daten von Hand oder wartet auf Freigaben? Wir prüfen mit Ihnen, welche Schritte entfallen können und welche sich automatisieren lassen.",
    sections: [
      {
        title: "Was kostet Ihr Team Zeit?",
        items: [
          { title: "Zu viele Zwischenschritte", text: "Für jeden Sonderfall kommt eine weitere Liste oder ein zusätzlicher Arbeitsschritt hinzu." },
          { title: "Getrennte Anwendungen", text: "Ihr Team kopiert Daten aus E-Mails in mehrere Programme und muss jede Änderung mehrfach eintragen." },
          { title: "Fehlende Informationen", text: "Bevor Sie entscheiden können, müssen Sie erst nachfragen, welche Zahlen aktuell sind." },
          { title: "Unklare Zuständigkeiten", text: "Eine Freigabe bleibt auch mit neuer Software liegen, wenn niemand weiß, wer dafür zuständig ist." },
        ],
      },
      {
        title: "So gehen wir vor",
        intro: "Zuerst klären wir mit Ihrem Team, was sich im Arbeitsalltag ändern soll.",
        items: [
          { title: "Verstehen", text: "Sie zeigen uns, wer an einem Vorgang arbeitet und welche Programme Ihr Team dazu nutzt." },
          { title: "Analysieren", text: "Wir prüfen, wo Ihr Team wartet, Daten doppelt erfasst oder Fehler riskiert." },
          { title: "Vereinfachen", text: "Gemeinsam streichen wir unnötige Schritte und klären, wer welche Entscheidung trifft." },
          { title: "Digitalisieren", text: "Wir klären, wo Ihre Software ausreicht und wann sich der Einsatz von Microsoft 365 oder anderen Cloud-Diensten lohnt." },
          { title: "Automatisieren", text: "Wir verbinden Ihre Anwendungen, damit sie Daten direkt austauschen können." },
          { title: "Betreuen", text: "Wir warten Ihre Systeme und passen sie an, wenn sich Ihre Abläufe ändern." },
        ],
      },
      {
        title: "Wann lohnt sich eine Umstellung?",
        items: [
          { title: "Wiederkehrende Aufgaben", text: "Sie pflegen regelmäßig dieselben Listen oder fragen per E-Mail nach ausstehenden Freigaben." },
          { title: "Ähnliche Programme", text: "Sie wollen eines von mehreren ähnlichen Programmen abschaffen, kennen aber die Abhängigkeiten noch nicht." },
          { title: "Mehr Beteiligte", text: "Ihr Team wächst. Die mündliche Übergabe reicht nicht mehr aus, um den Stand jedes Auftrags zu kennen." },
          { title: "Neue Software", text: "Sie planen den Wechsel in die Cloud oder zu Microsoft 365 und müssen entscheiden, womit Sie anfangen." },
        ],
      },
    ],
    ctaTitle: "Welcher Ablauf hält Sie auf?",
    ctaText: "Beschreiben Sie uns einen typischen Vorgang. Wir klären gemeinsam, wo sich eine Änderung zuerst lohnt.",
    ctaLabel: "Ablauf besprechen",
    ctaHref: "/#kontakt",
    related: [
      { label: "Kompetenzen ansehen", href: "/kompetenzen" },
      { label: "IT-Risiken einordnen", href: "/it-risiken" },
      { label: "Leistungen ansehen", href: "/leistungen" },
    ],
  },
  kompetenzen: {
    slug: "kompetenzen",
    eyebrow: "Kompetenzen",
    title: "Ihre IT planen",
    accent: "und betreuen.",
    art: "knot",
    introLink: "Kompetenzen ansehen",
    description: "Kompetenzen von Leon Pllana IT-Solutions: Prozessanalyse, Microsoft 365, Cloud, Cyber Security, Automatisierung, Software und KI.",
    summary: "Wir verbinden Ihre Anwendungen, richten Microsoft 365 ein und betreuen Ihre Cloud-Dienste. Dabei nutzen wir Ihre bestehende Infrastruktur.",
    sections: [
      {
        title: "Wobei wir Sie unterstützen",
        items: [
          { title: "Digitalisierungsberatung", text: "Welche Vorhaben sind für Ihren Betrieb am wichtigsten? Gemeinsam legen wir die Reihenfolge fest." },
          { title: "Prozesse automatisieren", text: "Wir dokumentieren, wie Ihr Team arbeitet, vereinfachen die Abläufe und automatisieren wiederkehrende Aufgaben." },
          { title: "IT-Infrastruktur und Cloud", text: "Wir richten digitale Arbeitsplätze ein und betreuen Ihre Server und Cloud-Anwendungen." },
          { title: "IT-Sicherheit und Backups", text: "Wir prüfen Zugriffsrechte, überwachen die vereinbarten Systeme und testen, ob sich Ihre Daten wiederherstellen lassen." },
          { title: "Software und Schnittstellen", text: "Wir entwickeln Software für Ihre Abläufe und verbinden bestehende Anwendungen über Schnittstellen (APIs)." },
          { title: "KI im Unternehmen", text: "KI kann Ihr Team bei der Recherche und beim Sortieren von Informationen unterstützen." },
        ],
      },
      {
        title: "Was wir vorab klären",
        items: [
          { title: "Welche Software passt?", text: "Wer braucht welche Daten? Davon hängt ab, ob Standardsoftware ausreicht oder eine eigene Anwendung sinnvoll ist." },
          { title: "Wie schützen wir Ihre Daten?", text: "Wir planen die Zugriffsrechte, die Datensicherung und die Wiederherstellung." },
          { title: "Wer übernimmt die Wartung?", text: "Wir legen mit Ihnen fest, wer den Betrieb dokumentiert, die Systeme wartet und Änderungen umsetzt." },
        ],
      },
    ],
    ctaTitle: "Welche Software brauchen Sie?",
    ctaText: "Schildern Sie uns, was Ihr Team erledigen möchte. Wir prüfen, ob Ihre vorhandenen Programme dafür ausreichen.",
    ctaLabel: "IT-Beratung anfragen",
    ctaHref: "/#kontakt",
    related: [
      { label: "Strategische Digitalisierung", href: "/strategische-digitalisierung" },
      { label: "Pakete & Betreuung", href: "/pakete" },
      { label: "Referenzen", href: "/referenzen" },
    ],
  },
  "it-risiken": {
    slug: "it-risiken",
    eyebrow: "IT-Risiken & Betriebssicherheit",
    title: "Wie sicher ist",
    accent: "Ihre IT?",
    art: "cube",
    introLink: "Risiken erkennen",
    description: "IT-Risiken für Unternehmen erkennen: Backups, Wiederherstellung, Berechtigungen, E-Mail, Endgeräte, Prozesse und Website-Betrieb.",
    summary: "Wir prüfen mit Ihnen, wer auf Ihre Daten zugreifen kann und wie schnell Sie nach einem Ausfall weiterarbeiten können.",
    sections: [
      {
        title: "Wo entstehen IT-Risiken?",
        items: [
          { title: "Backups und Wiederherstellung", text: "Selbst wenn die Sicherung fehlerfrei läuft, kann die Wiederherstellung länger dauern, als Ihr Betrieb verkraftet." },
          { title: "Konten und Zugriffsrechte", text: "Über alte Konten behalten frühere Mitarbeitende unter Umständen Zugriff. Bei geteilten Konten ist schwer nachvollziehbar, wer etwas geändert hat." },
          { title: "Microsoft 365 und E-Mail", text: "Prüfen Sie die Mehrfaktor-Authentifizierung und die Administratorkonten regelmäßig. Regeln Sie beim Austritt aus dem Unternehmen, was mit Weiterleitungen und Archiven geschieht." },
          { title: "Endgeräte", text: "Verwalten Sie Updates und Verschlüsselung zentral. Legen Sie fest, was Ihr Team bei einem verlorenen Gerät tun soll." },
          { title: "Server und Anwendungen", text: "Bei einer Störung muss Ihr Team wissen, welche Anwendungen vom betroffenen Server abhängen. Dokumentieren Sie auch Updates, Überwachung und Sicherungen." },
          { title: "Website", text: "Veraltete Software und fehlende Wartung können die Sicherheit und Auffindbarkeit Ihrer Website beeinträchtigen." },
        ],
      },
      {
        title: "Vier Fragen für den Ernstfall",
        items: [
          { title: "Funktioniert die Wiederherstellung?", text: "Wann hat Ihr Team zuletzt Daten aus einer Sicherung wiederhergestellt? Prüfen Sie auch, wie lange der Test gedauert hat." },
          { title: "Wer hat heute worauf Zugriff?", text: "Halten Sie fest, wer welche Rechte braucht. Aktualisieren Sie die Zugänge, wenn jemand ins Team kommt oder es verlässt." },
          { title: "Was muss zuerst wieder laufen?", text: "Legen Sie für jedes wichtige System fest, wie lange Ihr Betrieb darauf verzichten kann." },
          { title: "Wer übernimmt im Störungsfall?", text: "Auch die Vertretung braucht die notwendigen Zugänge und eine Anleitung für den Ausfall." },
        ],
      },
      {
        title: "So senken wir das Risiko",
        items: [
          { title: "Priorisieren", text: "Gemeinsam klären wir, was sofort erledigt werden muss und was warten kann." },
          { title: "Testen", text: "Wir prüfen Zugriffsrechte und Schutzmaßnahmen in der Praxis und testen die Wiederherstellung." },
          { title: "Dokumentieren", text: "Wir halten fest, wer im Störungsfall welche Aufgabe übernimmt und welche Zugänge dafür nötig sind." },
        ],
      },
    ],
    ctaTitle: "Was darf nicht ausfallen?",
    ctaText: "Nennen Sie uns die Anwendungen, auf die Ihr Team angewiesen ist. Wir klären mit Ihnen, welche Risiken zuerst zu prüfen sind.",
    ctaLabel: "IT-Risiken besprechen",
    ctaHref: "/#kontakt",
    related: [
      { label: "Cloud & App Care", href: "/leistungen/cloud-app-care" },
      { label: "Workplace Care", href: "/leistungen/workplace-care" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  "ueber-uns": {
    slug: "ueber-uns",
    eyebrow: "Über uns",
    title: "Leon Pllana",
    accent: "IT-Solutions.",
    art: "arch",
    introLink: "So arbeiten wir",
    description: "Über Leon Pllana IT-Solutions: strategische Digitalisierung, IT-Architektur, Software, Cloud, Security, Automatisierung und langfristige Betreuung.",
    summary: "Wir beraten Unternehmen bei der Digitalisierung, entwickeln Software und betreuen die IT im laufenden Betrieb.",
    sections: [
      {
        title: "Wie wir zusammenarbeiten",
        items: [
          { title: "Ihre Arbeitsabläufe", text: "Sie zeigen uns, wie Ihr Team arbeitet und wo die vorhandene Software den Alltag erschwert." },
          { title: "Ihre IT", text: "Wir verbinden Ihre Anwendungen über Schnittstellen, automatisieren Aufgaben und betreuen Microsoft 365 und Cloud-Dienste." },
          { title: "Ihre Investitionen", text: "Wir prüfen, welche Systeme Sie weiter nutzen können und wo sich eine Neuanschaffung lohnt." },
          { title: "Unsere Empfehlungen", text: "Wir begründen unsere Empfehlungen und halten gemeinsam getroffene Entscheidungen schriftlich fest." },
        ],
      },
      {
        title: "Wie wir Projekte umsetzen",
        items: [
          { title: "Technik auswählen", text: "Entscheidend ist, welche Arbeitsschritte sich für Ihr Team mit einer Anwendung vereinfachen lassen." },
          { title: "Schrittweise umstellen", text: "Sie können mit einem einzelnen Ablauf beginnen und später weitere Aufgaben automatisieren." },
          { title: "Betrieb planen", text: "Wir klären frühzeitig, wer Ihre Systeme nach dem Start betreut und weiterentwickelt." },
        ],
      },
    ],
    ctaTitle: "Was planen Sie?",
    ctaText: "Beschreiben Sie kurz Ihr Vorhaben und die Systeme, die Sie heute nutzen.",
    ctaLabel: "Projekt anfragen",
    ctaHref: "/#kontakt",
    related: [
      { label: "Referenzen", href: "/referenzen" },
      { label: "Strategische Digitalisierung", href: "/strategische-digitalisierung" },
      { label: "FAQ", href: "/faq" },
    ],
  },
} satisfies Record<string, HubContent>;

export function getHub(key: keyof typeof hubs): HubContent {
  return hubs[key];
}

export function getHubMetadata(content: HubContent) {
  return pageMetadata(content.eyebrow, content.description, `${siteUrl}/${content.slug}`);
}

export function getHubStructuredData(content: HubContent) {
  const url = `${siteUrl}/${content.slug}`;
  const isAbout = content.slug === "ueber-uns";
  return {
    "@context": "https://schema.org",
    "@type": isAbout ? "AboutPage" : "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: `${content.title} ${content.accent}`,
    description: content.description,
    inLanguage: "de",
    isPartOf: website,
    publisher,
    ...(isAbout ? { mainEntity: publisher } : { about: { "@type": "Thing", name: content.eyebrow } }),
    relatedLink: content.related.map(({ href }) => siteUrl + href),
    breadcrumb: breadcrumbs([
      { name: "Startseite", url: siteUrl },
      { name: content.eyebrow, url },
    ]),
  };
}
