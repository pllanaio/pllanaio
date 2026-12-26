"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "@/components/locale-provider";
import { CONSENT_KEY, hasAnalyticsConsent, readChoice, saveChoice, type Consent } from "@/lib/tracking";

const choiceStyle = "min-h-11 rounded-full border border-foreground/30 px-5 text-sm font-medium hover:border-foreground focus-visible:border-foreground";
const explanations = {
  de: ["Erforderlich für Sicherheit, Sprache und Grundfunktionen.", "Hilft uns, die Nutzung mit pseudonymen Kennungen auszuwerten und die Website zu verbessern."],
  en: ["Required for security, language and basic functions.", "Helps us analyse usage data using pseudonymous identifiers and improve the website."],
  sq: ["Nevojiten për sigurinë, gjuhën dhe funksionet bazë.", "Na ndihmojnë të analizojmë përdorimin me identifikues pseudonimë dhe të përmirësojmë faqen."],
};

export function CookieBanner({ home = false }: { home?: boolean }) {
  // On the homepage the panel follows the hero. Other pages share a slot above the footer.
  const isHome = usePathname() === "/";
  return home === isHome ? <ConsentPanel /> : null;
}

function ConsentPanel() {
  const { t, locale } = useLocale();
  const [necessaryText, analyticsText] = explanations[locale];
  const cookie = t.cookie;
  const [visible, setVisible] = useState(false);
  const [reopened, setReopened] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const preferenceRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (visible && settingsOpen) preferenceRef.current?.focus();
  }, [visible, settingsOpen, reopened]);

  useEffect(() => {
    const current = readChoice();
    let timer: number | undefined;

    if (!current) {
      timer = window.setTimeout(() => setVisible(true), 0);
    }

    const openSettings = () => {
      if (timer) window.clearTimeout(timer);
      triggerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setReopened(true);
      setVisible(true);
      setSettingsOpen(true);
      setAnalytics(hasAnalyticsConsent());
    };

    const sync = (event: StorageEvent) => {
      if (event.key !== CONSENT_KEY && event.key !== null) return;
      window.clearTimeout(timer);
      setAnalytics(hasAnalyticsConsent());
      setVisible(!readChoice());
    };
    window.addEventListener("storage", sync);
    window.addEventListener("pllana-open-cookie-settings", openSettings);
    return () => {
      if (timer) window.clearTimeout(timer);
      window.removeEventListener("storage", sync);
      window.removeEventListener("pllana-open-cookie-settings", openSettings);
    };
  }, []);

  function saveConsent(value: Consent) {
    saveChoice(value);
    setVisible(false);
    triggerRef.current?.focus();
  }

  if (!visible) return null;

  const inFlow = !reopened;
  return (
    <div className={inFlow ? "home-consent" : "fixed inset-x-0 bottom-0 z-[80] max-h-[90dvh] overflow-y-auto px-3 pb-3 sm:px-6 sm:pb-6"}>
      <div className={inFlow ? "home-width" : "mx-auto max-w-4xl rounded-[1.5rem] border border-border bg-background/95 p-4 shadow-premium sm:rounded-[2rem] sm:p-6 sm:backdrop-blur-xl"}>
        <div className={inFlow ? "home-consent-inner" : "grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end"}>
          <div>
            <p className="text-base font-semibold tracking-[-0.03em] sm:text-lg">{cookie.title}</p>
            <p className="mt-2 max-w-3xl text-xs leading-5 text-muted-foreground sm:text-sm sm:leading-6">{cookie.text}</p>
            <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
              <Link prefetch={false} href="/cookie-richtlinie" className="underline-offset-4 hover:text-foreground hover:underline">
                {t.legal.cookies}
              </Link>
              <Link prefetch={false} href="/datenschutz" className="underline-offset-4 hover:text-foreground hover:underline">
                {t.legal.privacy}
              </Link>
            </div>
            {settingsOpen ? (
              <div className="mt-4 grid gap-3 rounded-2xl border border-border bg-muted/30 p-3 text-left sm:p-4">
                <label className="flex items-start justify-between gap-4 text-sm">
                  <span>
                    <span className="font-medium">{cookie.necessary}</span>
                    <span className="mt-1 block text-muted-foreground">{necessaryText}</span>
                  </span>
                  <input type="checkbox" checked readOnly className="mt-1" />
                </label>
                <label className="flex items-start justify-between gap-4 text-sm">
                  <span>
                    <span className="font-medium">{cookie.analytics}</span>
                    <span className="mt-1 block text-muted-foreground">{analyticsText}</span>
                  </span>
                  <input ref={preferenceRef} type="checkbox" checked={analytics} onChange={(event) => setAnalytics(event.target.checked)} className="mt-1" />
                </label>
              </div>
            ) : null}
          </div>
          <div className={inFlow ? "flex flex-wrap gap-2" : "grid grid-cols-1 gap-2 sm:flex sm:flex-row lg:flex-col"}>
            <button type="button" className={choiceStyle} onClick={() => saveConsent("accepted")}>{cookie.accept}</button>
            {settingsOpen ? (
              <button type="button" className={choiceStyle} onClick={() => saveConsent(analytics ? "accepted" : "declined")}>{cookie.save}</button>
            ) : (
              <button type="button" className={choiceStyle} onClick={() => setSettingsOpen(true)}>{cookie.settings}</button>
            )}
            <button type="button" className={choiceStyle} onClick={() => saveConsent("declined")}>{cookie.decline}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CookieSettingsButton() {
  const { t } = useLocale();
  return (
    <button
      type="button"
      className="transition hover:text-foreground"
      onClick={() => window.dispatchEvent(new Event("pllana-open-cookie-settings"))}
    >
      {t.cookie.reopen}
    </button>
  );
}
