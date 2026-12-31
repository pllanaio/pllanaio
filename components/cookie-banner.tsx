"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "@/components/locale-provider";
import { CONSENT_KEY, readChoice, saveChoice, type Consent } from "@/lib/tracking";
import "./cookie-banner.css";

const openSettings = "pllana-open-cookie-settings";
const legalPages = new Set(["/datenschutz", "/cookie-richtlinie", "/impressum", "/agb"]);

function subscribe(update: () => void) {
  function sync(event: StorageEvent) {
    if (event.key === CONSENT_KEY || event.key === null) update();
  }
  window.addEventListener("storage", sync);
  window.addEventListener(CONSENT_KEY, update);
  window.addEventListener("pageshow", update);
  document.addEventListener("visibilitychange", update);
  return () => {
    window.removeEventListener("storage", sync);
    window.removeEventListener(CONSENT_KEY, update);
    window.removeEventListener("pageshow", update);
    document.removeEventListener("visibilitychange", update);
  };
}

// An unknown server snapshot must not show the prompt to returning visitors.
function currentChoice() {
  return readChoice()?.value ?? null;
}

export function CookieBanner() {
  const pathname = usePathname();
  const choice = useSyncExternalStore(subscribe, currentChoice, () => undefined);
  if (choice === undefined) return null;
  // Navigation and decisions in other tabs dismiss any stale, unsaved settings.
  return <ConsentPanel key={`${pathname}:${choice}`} choice={choice} legal={legalPages.has(pathname)} />;
}

function ConsentPanel({ choice, legal }: { choice: Consent | null; legal: boolean }) {
  const { t } = useLocale();
  const { cookie } = t;
  const [trigger, setTrigger] = useState<HTMLButtonElement | null>(null);
  const [customize, setCustomize] = useState(false);
  const [analytics, setAnalytics] = useState(choice === "accepted");
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const preference = useRef<HTMLInputElement>(null);
  const visible = Boolean(trigger) || (choice === null && !legal);
  const settings = Boolean(trigger) || customize;

  useEffect(() => {
    function open(event: Event) {
      setAnalytics(currentChoice() === "accepted");
      setTrigger((event as CustomEvent<HTMLButtonElement>).detail);
    }
    window.addEventListener(openSettings, open);
    return () => window.removeEventListener(openSettings, open);
  }, []);

  useLayoutEffect(() => {
    const panel = dialog.current;
    if (!visible || !panel) return;
    const root = document.documentElement;
    const gutter = window.innerWidth - root.clientWidth;
    if (gutter > 0) root.style.setProperty("--cookie-gutter", `${gutter}px`);
    panel.showModal();
    return () => {
      panel.close();
      root.style.removeProperty("--cookie-gutter");
      trigger?.focus({ preventScroll: true });
    };
  }, [visible, trigger]);

  useLayoutEffect(() => {
    if (!visible) return;
    if (settings) preference.current?.focus();
    else title.current?.focus();
  }, [visible, settings]);

  function save(value: Consent) {
    setTrigger(null);
    saveChoice(value);
  }

  if (!visible) return null;

  return (
    <dialog
      ref={dialog}
      className="cookie-dialog page-dark"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-description"
      onCancel={(event) => {
        event.preventDefault();
        if (trigger) setTrigger(null);
        else save("declined");
      }}
    >
      <div>
        <h2 id="cookie-title" ref={title} tabIndex={-1}>{settings ? cookie.reopen : cookie.title}</h2>
        <p id="cookie-description">{settings ? cookie.change : cookie.text}</p>
        {settings && (
          <div className="cookie-options">
            <label>
              <input type="checkbox" checked disabled />
              <span>{cookie.necessary}<small>{cookie.necessaryText}</small></span>
            </label>
            <label>
              <input ref={preference} type="checkbox" checked={analytics} onChange={(event) => setAnalytics(event.target.checked)} />
              <span>{cookie.analytics}<small>{cookie.analyticsText}</small></span>
            </label>
          </div>
        )}
        <div className="cookie-links">
          <Link href="/datenschutz" prefetch={false}>{t.legal.privacy}</Link>
          <Link href="/cookie-richtlinie" prefetch={false}>{cookie.policy}</Link>
          <Link href="/impressum" prefetch={false}>{t.legal.imprint}</Link>
          {trigger ? (
            <button type="button" onClick={() => setTrigger(null)}>{cookie.cancel}</button>
          ) : (
            <button type="button" onClick={() => setCustomize(!customize)}>
              {settings ? cookie.back : cookie.settings}
            </button>
          )}
        </div>
      </div>
      <div className="cookie-actions">
        <button type="button" className="home-action" onClick={() => save("declined")}>{cookie.decline}</button>
        {settings ? (
          <button type="button" className="home-action" onClick={() => save(analytics ? "accepted" : "declined")}>{cookie.save}</button>
        ) : (
          <button type="button" className="home-action" onClick={() => save("accepted")}>{cookie.accept}</button>
        )}
      </div>
    </dialog>
  );
}

export function CookieSettingsButton() {
  const { t } = useLocale();
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      className="transition hover:text-foreground"
      onClick={(event) => window.dispatchEvent(new CustomEvent(openSettings, { detail: event.currentTarget }))}
    >
      {t.cookie.reopen}
    </button>
  );
}
