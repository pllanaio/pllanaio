import { Check } from "lucide-react";
import { SectionLabel } from "@/components/interior";
import { SiteIntelligenceResults } from "@/components/website-check/site-intelligence-results";
import type { Locale } from "@/lib/i18n";
import { getWebsiteCheckTranslation } from "@/lib/website-check/i18n";
import type { WebsiteCheckResult, WebsiteScore } from "@/lib/website-check/types";

function StatusIcon({ status }: { status: WebsiteScore["status"] }) {
  if (status === "very-good") return <Check className="h-5 w-5" aria-hidden="true" />;
  if (status === "unavailable") return <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14" /></svg>;
  return <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3 2.8 19h18.4L12 3Z" /><path d="M12 9v4" /><path d="M12 17h.01" /></svg>;
}

type ReportDetailsProps = {
  result: WebsiteCheckResult;
  locale?: Locale;
  standalone?: boolean;
};

export function ReportDetails({ result, locale = "de", standalone = false }: ReportDetailsProps) {
  const t = getWebsiteCheckTranslation(locale).tool;
  const SectionTitle = standalone ? "h2" : "h3";
  const ItemTitle = standalone ? "h3" : "h4";
  const metricsId = standalone ? "report-metrics" : "website-check-metrics-title";
  const findingsId = standalone ? "report-findings" : "website-check-findings-title";
  const ratings = {
    good: t.ratingGood,
    "needs-improvement": t.ratingImprove,
    poor: t.ratingPoor,
    unknown: t.ratingUnknown,
  };

  return (
    <>
      <dl className="check-details">
        {standalone && <div><dt>Analysierte URL</dt><dd>{result.normalizedUrl}</dd></div>}
        <div>
          <dt>{standalone ? "Teststrategie" : t.test}</dt>
          <dd>{result.strategy === "mobile" ? "Mobile" : "Desktop"}</dd>
        </div>
        <div>
          <dt>{standalone ? "Analysezeitpunkt" : t.analysis}</dt>
          <dd>{new Date(result.createdAt).toLocaleString(locale === "de" ? "de-DE" : locale === "sq" ? "sq-AL" : "en-GB")}</dd>
        </div>
      </dl>

      <section className="mt-12" aria-labelledby={standalone ? "report-scores" : undefined}>
        {standalone && <h2 className="check-heading mb-8" id="report-scores">Hauptscores</h2>}
        <div className="check-grid">
          {Object.values(result.scores).map((score) => (
            <article key={score.key}>
              <h3 className="font-semibold">{score.label}</h3>
              <p className="my-4 text-6xl font-semibold tracking-[-.06em]">
                {score.value ?? <><span aria-hidden="true">–</span><span className="sr-only">{t.unavailable}</span></>}
                <span className="ml-1 text-base font-normal tracking-normal text-muted-foreground">/100</span>
              </p>
              <p data-rating={score.status} className="flex items-center gap-2 text-sm font-medium">
                <StatusIcon status={score.status} /> {score.statusLabel}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby={metricsId} className="mt-16">
        <SectionLabel>{t.metricsEyebrow}</SectionLabel>
        <SectionTitle id={metricsId} className="check-heading mt-4">{standalone ? "Zentrale Messwerte" : t.metricsTitle}</SectionTitle>
        <p className="page-copy">{result.fieldDataAvailable ? t.fieldData : t.noFieldData}</p>
        <div className="check-grid check-metrics mt-8">
          {result.metrics.map((metric) => (
            <article key={`${metric.key}-${metric.source}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <ItemTitle className="font-semibold">{metric.label}</ItemTitle>
                <span className="text-sm text-muted-foreground">{metric.sourceLabel}</span>
              </div>
              <p data-rating={metric.rating} className="my-3 text-3xl font-semibold tracking-tight">{metric.value ?? t.unavailable}</p>
              <p className="text-sm leading-6 text-muted-foreground">{ratings[metric.rating]}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby={findingsId} className="page-rows mt-16">
        <SectionLabel>{t.findingsEyebrow}</SectionLabel>
        <SectionTitle id={findingsId} className="check-heading mt-4 mb-8">{standalone ? "Priorisierte Erkenntnisse" : t.findingsTitle}</SectionTitle>
        {result.findings.map((finding, index) => (
          <article key={finding.id}>
            <span className="page-index" data-rating={finding.severity}>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <ItemTitle className="text-xl font-semibold tracking-tight">{finding.title}</ItemTitle>
              <p className="mt-2 text-sm font-medium">{finding.technicalSummary}</p>
              <p className="page-copy">{finding.businessImpact}</p>
            </div>
          </article>
        ))}
      </section>

      {result.intelligence && <SiteIntelligenceResults intelligence={result.intelligence} standalone={standalone} />}
    </>
  );
}
