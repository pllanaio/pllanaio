import { Check, Code2, ShieldCheck, Sparkles } from "lucide-react";
import { SectionLabel } from "@/components/interior";
import type { IntelligenceItem, IntelligenceSection, SiteIntelligenceResult } from "@/lib/website-check/types";

function statusIcon(status: IntelligenceItem["status"]) {
  if (status === "good") return <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-300" aria-hidden="true" />;
  if (status === "warning") return <Sparkles className="h-4 w-4 text-amber-600 dark:text-amber-300" aria-hidden="true" />;
  if (status === "critical") return <ShieldCheck className="h-4 w-4 text-red-600 dark:text-red-300" aria-hidden="true" />;
  if (status === "unknown") return <Code2 className="h-4 w-4 text-muted-foreground" aria-hidden="true" />;
  return <Sparkles className="h-4 w-4 text-sky-600 dark:text-sky-300" aria-hidden="true" />;
}

function scoreLabel(score: number | null) {
  if (score === null) return "Analyse";
  if (score >= 80) return "Gut";
  if (score >= 50) return "Ausbaufähig";
  return "Handlungsbedarf";
}

function IntelligenceCard({ section }: { section: IntelligenceSection }) {
  return (
    <details className="check-analysis group">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-6">
        <div className="min-w-0">
          <span className="text-xl font-semibold tracking-tight">{section.title}</span>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{section.description}</p>
        </div>
        <div className="text-right">
          <div className="text-sm font-medium">{section.score === null ? "–" : `${section.score}/100`}</div>
          <div className="mt-1 text-xs text-muted-foreground">{scoreLabel(section.score)}</div>
        </div>
        <span aria-hidden="true" className="page-index text-2xl motion-safe:transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="border-t border-border pb-7 pt-2">
        <div className="divide-y divide-border">
          {section.items.map((entry, index) => (
            <div key={`${entry.label}-${index}`} className="grid gap-2 py-4 sm:grid-cols-[minmax(0,0.36fr)_minmax(0,0.64fr)] sm:gap-6">
              <div className="flex items-start gap-2 text-sm font-medium">
                <span className="mt-0.5">{statusIcon(entry.status)}</span>
                <span>{entry.label}</span>
              </div>
              <div className="min-w-0 text-sm leading-6 text-muted-foreground">
                <p className="break-words">{entry.value}</p>
                {entry.evidence && <p className="mt-1 break-words text-xs opacity-80">Nachweis: {entry.evidence}</p>}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Erkennungssicherheit: {section.confidence === "high" ? "hoch" : section.confidence === "medium" ? "mittel" : "niedrig"}</p>
      </div>
    </details>
  );
}

export function SiteIntelligenceResults({ intelligence, standalone }: { intelligence: SiteIntelligenceResult; standalone: boolean }) {
  const SectionTitle = standalone ? "h2" : "h3";
  return (
    <section className="mt-16" aria-labelledby="site-intelligence-title">
      <div className="max-w-4xl">
        <SectionLabel>Erweiterte Website-Analyse</SectionLabel>
        <SectionTitle id="site-intelligence-title" className="check-heading mt-4">Alles, was öffentlich über die Website erkennbar ist</SectionTitle>
        <p className="page-copy">Technologie, Hosting-Indikatoren, DNS, Sicherheit, SEO, AEO, GEO, Tracking, Rechtliches und weitere öffentlich sichtbare Signale.</p>
      </div>

      {intelligence.notes.length > 0 && (
        <div className="mt-8 border-l-2 border-amber-500 pl-5 text-sm leading-6">
          {intelligence.notes.map((note) => <p key={note}>{note}</p>)}
        </div>
      )}

      <div className="mt-8 divide-y divide-border border-y border-border">
        {intelligence.sections.map((entry) => <IntelligenceCard key={entry.key} section={entry} />)}
      </div>
    </section>
  );
}
