"use client";

import { ChangeEvent, FormEvent, Suspense, useEffect, useId, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { ArrowDown, Monitor, Smartphone } from "lucide-react";
import { Scan } from "@/components/home/icons";
import { PageHero } from "@/components/interior";
import { useLocale } from "@/components/locale-provider";
import { getWebsiteCheckTranslation } from "@/lib/website-check/i18n";
import { trackWebsiteCheckEvent } from "@/lib/website-check/analytics";
import type { WebsiteCheckResult, WebsiteCheckStrategy } from "@/lib/website-check/types";
import { AnalysisProgress, progressSteps } from "@/components/website-check/analysis-progress";
import type { WebsiteCheckPreview } from "@/components/website-check/report-lead-form";

const ReportLeadForm = dynamic(() => import("./report-lead-form").then((module) => module.ReportLeadForm));
const WebsiteCheckResults = dynamic(() => import("./website-check-results").then((module) => module.WebsiteCheckResults));

interface AnalyzeResponse {
  ok: true;
  preview: WebsiteCheckPreview;
  analysisToken: string;
  cacheHit: boolean;
}
interface ErrorResponse { ok: false; error?: { code?: string; message?: string }; }

function MarketingNotice() {
  const { locale } = useLocale();
  const { hero } = getWebsiteCheckTranslation(locale);
  const marketing = useSearchParams().get("marketing");
  if (marketing === "confirmed") return <p className="mt-5 status-success" role="status">{hero.confirmed}</p>;
  if (marketing === "invalid") return <p className="mt-5 status-warning" role="status">{hero.invalid}</p>;
  return null;
}

export function WebsiteCheckTool() {
  const { locale } = useLocale();
  const { hero, nav, tool: t } = getWebsiteCheckTranslation(locale);
  const [url, setUrl] = useState("");
  const [strategy, setStrategy] = useState<WebsiteCheckStrategy>("mobile");
  const [state, setState] = useState<"idle" | "analyzing" | "success" | "error">("idle");
  const [activeStep, setActiveStep] = useState(0);
  const [preview, setPreview] = useState<WebsiteCheckPreview | null>(null);
  const [result, setResult] = useState<WebsiteCheckResult | null>(null);
  const [analysisToken, setAnalysisToken] = useState("");
  const [marketingConfirmationSent, setMarketingConfirmationSent] = useState(false);
  const [error, setError] = useState("");
  const errorRef = useRef<HTMLParagraphElement>(null);
  const inputId = useId();

  useEffect(() => {
    if (state !== "analyzing") return;
    const interval = window.setInterval(
      () => setActiveStep((current) => Math.min(current + 1, progressSteps.length - 1)),
      1_300,
    );
    return () => window.clearInterval(interval);
  }, [state]);

  useEffect(() => {
    if (state === "error") errorRef.current?.focus();
  }, [state]);

  async function analyze(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPreview(null);
    setResult(null);
    setAnalysisToken("");
    setMarketingConfirmationSent(false);

    const trimmed = url.trim();
    if (!trimmed || trimmed.length > 2048) {
      setError(t.invalidUrl);
      setState("error");
      return;
    }

    setActiveStep(0);
    setState("analyzing");
    trackWebsiteCheckEvent({ event: "website_check_started", strategy });

    try {
      const response = await fetch("/api/website-check/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: trimmed, strategy, locale }),
      });
      const payload = await response.json().catch(() => null) as AnalyzeResponse | ErrorResponse | null;

      if (!response.ok || !payload || !payload.ok) {
        const message = payload && "error" in payload ? payload.error?.message : t.genericError;
        const code = payload && "error" in payload ? payload.error?.code : "UNKNOWN";
        trackWebsiteCheckEvent({ event: "website_check_failed", strategy, error_code: code });
        throw new Error(message || t.genericError);
      }

      setActiveStep(progressSteps.length - 1);
      setPreview(payload.preview);
      setAnalysisToken(payload.analysisToken);
      setState("success");
      trackWebsiteCheckEvent({
        event: "website_check_completed",
        domain: payload.preview.domain,
        strategy: payload.preview.strategy,
      });
    } catch (analysisError) {
      setError(analysisError instanceof Error ? analysisError.message : t.genericError);
      setState("error");
    }
  }

  return (
    <>
      <PageHero
        label={nav.check}
        title={hero.title}
        accent={hero.accent}
        description={hero.text}
        art="orb"
      >
        <Suspense fallback={null}><MarketingNotice /></Suspense>

        <form id="website-check" onSubmit={analyze} noValidate className="check-form" aria-label={nav.check} aria-busy={state === "analyzing"}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor={inputId} className="text-sm font-semibold">{t.urlLabel}</label>
            <fieldset className="check-device" disabled={state === "analyzing"}>
              <legend className="sr-only">{t.device}</legend>
              {(["mobile", "desktop"] as const).map((option) => (
                <label key={option}>
                  <input type="radio" name="strategy" value={option} checked={strategy === option} onChange={() => setStrategy(option)} className="sr-only" />
                  <span>
                    {option === "mobile" ? <Smartphone aria-hidden="true" /> : <Monitor aria-hidden="true" />}
                    {option === "mobile" ? "Mobile" : "Desktop"}
                  </span>
                </label>
              ))}
            </fieldset>
          </div>

          <div className="check-url">
            <input
              id={inputId}
              name="url"
              type="text"
              inputMode="url"
              autoComplete="url"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              required
              placeholder={t.placeholder}
              value={url}
              onChange={(event: ChangeEvent<HTMLInputElement>) => setUrl(event.target.value)}
              maxLength={2048}
              disabled={state === "analyzing"}
              aria-invalid={state === "error"}
              aria-describedby={`${inputId}-help ${inputId}-error`}
            />
            <button type="submit" disabled={state === "analyzing"} className="home-action">
              {state === "analyzing" ? t.running : t.submit}<Scan />
            </button>
          </div>

          <p id={`${inputId}-help`} className="mt-3 text-sm leading-5 text-muted-foreground">{t.help}</p>
          <div id={`${inputId}-error`} aria-live="assertive">
            {state === "error" && (
              <p ref={errorRef} tabIndex={-1} className="mt-5 scroll-mt-24 text-sm status-error">
                <strong className="mb-1 block text-base">{t.errorTitle}</strong>
                {error} {t.errorHint}
              </p>
            )}
          </div>
        </form>

        {state === "analyzing" ? <AnalysisProgress activeStep={activeStep} /> : (
          <nav className="check-jump flex gap-6 text-sm" aria-label={nav.check}>
            <a href="#was-wird-geprueft" className="inline-flex items-center gap-2 hover:underline">{nav.scope}<ArrowDown aria-hidden="true" className="size-4" /></a>
            <a href="#faq" className="inline-flex items-center gap-2 hover:underline">{nav.faq}<ArrowDown aria-hidden="true" className="size-4" /></a>
          </nav>
        )}
      </PageHero>

      <Suspense fallback={
        <div className="page-dark pb-8">
          <div className="home-width"><AnalysisProgress activeStep={progressSteps.length - 1} /></div>
        </div>
      }>
        {state === "success" && preview && analysisToken && !result && (
          <ReportLeadForm
            preview={preview}
            analysisToken={analysisToken}
            onSuccess={(unlockedResult, confirmationSent) => {
              setResult(unlockedResult);
              setMarketingConfirmationSent(confirmationSent);
            }}
          />
        )}

        {state === "success" && result && (
          <WebsiteCheckResults result={result} marketingConfirmationSent={marketingConfirmationSent} />
        )}
      </Suspense>
    </>
  );
}
