import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { NorthEast } from "@/components/home/icons";
import { PageHero, PageShell } from "@/components/interior";
import { ReportDetails } from "@/components/website-check/result-components";
import { verifyEncryptedToken } from "@/lib/website-check/tokens";
import type { AnalysisTokenPayload } from "@/lib/website-check/types";
import "@/components/website-check/website-check.css";

export const metadata: Metadata = {
  title: "Ihr Website-Report",
  robots: { index: false, follow: false },
};

export default async function WebsiteCheckReportPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  let payload: AnalysisTokenPayload;
  try {
    payload = verifyEncryptedToken<AnalysisTokenPayload>(token, "website-check-analysis");
  } catch {
    notFound();
  }
  const result = payload.analysis;
  const pdfUrl = `/website-check/report/${encodeURIComponent(token)}/pdf`;

  return (
    <PageShell lang="de">
      <PageHero
        label="Ausführlicher Website-Report"
        title="Technische Auswertung für"
        accent={result.domain}
        description={result.summary}
        art="orb"
        compact
        actions={
          <>
            <a href={pdfUrl} download className="home-action check-cta">
              Report als PDF herunterladen <ArrowRight className="rotate-90" />
            </a>
            <Link href="/website-check" prefetch={false} className="home-action home-outline">
              Neuen Check starten <NorthEast />
            </Link>
          </>
        }
      />

      <article className="home-width page-section check-results">
        <ReportDetails result={result} standalone />

        {!result.intelligence && (
          <section className="mt-16 border-t border-border pt-10">
            <h2 className="check-heading">Erweiterte Analyse nicht gespeichert</h2>
            <p className="page-copy">Dieser Report stammt aus einer älteren Analyse. Starten Sie einen neuen Check, damit auch die Bereiche 1 bis 19 im Report und im PDF enthalten sind.</p>
            <Link href="/website-check" prefetch={false} className="home-more mt-6">Neuen Check starten <NorthEast /></Link>
          </section>
        )}

        <p className="mt-10 max-w-4xl text-sm leading-6 text-muted-foreground">
          Der Report basiert auf der Google PageSpeed Insights API und einer automatisierten Analyse öffentlich sichtbarer Signale. Messwerte können schwanken. Heuristische Erkennungen sind keine Garantie und ein hoher Score garantiert weder Rankings noch Umsatz.
        </p>
      </article>

      <section className="page-section page-dark">
        <div className="home-width page-columns">
          <h2 className="page-title">Was sind die nächsten sinnvollen Schritte?</h2>
          <div>
            <p className="page-copy">Die Ergebnisse sind eine technische Momentaufnahme und ersetzen keine vollständige fachliche Prüfung. In einem unverbindlichen Gespräch können die Befunde nach geschäftlicher Relevanz, Aufwand und realistischer Wirkung priorisiert werden.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/#kontakt" prefetch={false} className="home-action check-cta">Unverbindliches Erstgespräch vereinbaren <NorthEast /></Link>
              <a href={pdfUrl} download className="home-action home-outline">PDF herunterladen <ArrowRight className="rotate-90" /></a>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
