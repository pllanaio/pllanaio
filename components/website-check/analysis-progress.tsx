"use client";

import { useLocale } from "@/components/locale-provider";
import { getWebsiteCheckTranslation } from "@/lib/website-check/i18n";

export const progressSteps = Array.from({ length: 7 }, (_, index) => index);

export function AnalysisProgress({ activeStep }: { activeStep: number }) {
  const { locale } = useLocale();
  const t = getWebsiteCheckTranslation(locale).tool;

  return (
    <div className="check-progress mt-6 text-sm">
      <h2 className="text-base font-semibold">{t.progressTitle}</h2>
      <div className="my-3 flex gap-1" aria-hidden="true">
        {progressSteps.map((step) => <span key={step} data-active={step <= activeStep} />)}
      </div>
      <p role="status" aria-live="polite" aria-atomic="true">
        {activeStep + 1} / {t.progress.length} · {t.progress[activeStep]}
      </p>
      <p className="mt-1 text-muted-foreground">{t.progressText}</p>
    </div>
  );
}
