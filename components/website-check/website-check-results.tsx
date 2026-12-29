"use client";

import { useEffect, useRef } from "react";
import { SectionLabel } from "@/components/interior";
import { useLocale } from "@/components/locale-provider";
import { WebsiteCheckSuccess } from "@/components/website-check/report-lead-form";
import { ReportDetails } from "@/components/website-check/result-components";
import { getWebsiteCheckTranslation } from "@/lib/website-check/i18n";
import type { WebsiteCheckResult } from "@/lib/website-check/types";

type ResultsProps = { result: WebsiteCheckResult; marketingConfirmationSent: boolean };

export function WebsiteCheckResults({ result, marketingConfirmationSent }: ResultsProps) {
  const { locale } = useLocale();
  const t = getWebsiteCheckTranslation(locale).tool;
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true });
    titleRef.current?.scrollIntoView({ block: "start" });
  }, [result.id]);

  return (
    <section className="home-width page-section check-results" aria-labelledby="website-check-result-title">
      <SectionLabel>{t.report}</SectionLabel>
      <h2 ref={titleRef} tabIndex={-1} id="website-check-result-title" className="page-title scroll-mt-32">
        {t.resultFor} {result.domain}
      </h2>
      <p className="page-copy">{result.summary}</p>
      <ReportDetails result={result} locale={locale} />
      <WebsiteCheckSuccess marketingConfirmationSent={marketingConfirmationSent} />
    </section>
  );
}
