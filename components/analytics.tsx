"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { CONSENT_KEY, hasAnalyticsConsent, pushDataLayer, readChoice, syncMeasurement } from "@/lib/tracking";

function clickEvent(anchor: HTMLAnchorElement) {
  if (anchor.protocol === "mailto:") return "email_click";
  if (anchor.protocol === "tel:") return "phone_click";
  if (anchor.hostname === "werkfolio.pllana.io") return "werkfolio_click";
  if (["api.whatsapp.com", "wa.me"].includes(anchor.hostname)) return "whatsapp_click";
  if (/(^|\.)linkedin\.com$/.test(anchor.hostname)) return "linkedin_click";
  if (/(^|\.)instagram\.com$/.test(anchor.hostname)) return "instagram_click";
  if (anchor.hash === "#kontakt") return "cta_click";
  if (anchor.hash === "#denkweise") return "navigation_click";
  if (anchor.closest('a[aria-label*="Website öffnen"]')) return "partner_click";
}

export function trackEvent(event: string, params?: Record<string, string | number | boolean>) {
  pushDataLayer(event, params);
}

export function Analytics() {
  const scrollDepths = useRef(new Set<number>());
  const pathname = usePathname();

  useEffect(() => {
    let timer: number | undefined;
    const sync = () => {
      window.clearTimeout(timer);
      syncMeasurement();
      const saved = readChoice();
      if (saved) timer = window.setTimeout(sync, Math.min(saved.expires - Date.now() + 1, 2147483647));
    };
    const storage = (event: StorageEvent) => {
      if (event.key === CONSENT_KEY || event.key === null) sync();
    };
    const handleClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest("a");
      if (!anchor) return;
      const name = clickEvent(anchor);
      if (name) pushDataLayer(name);
    };
    function handleScroll() {
      if (!hasAnalyticsConsent()) return;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const percent = Math.round((window.scrollY / scrollable) * 100);
      for (const depth of [25, 50, 75, 100]) {
        if (percent >= depth && !scrollDepths.current.has(depth)) {
          scrollDepths.current.add(depth);
          pushDataLayer("scroll_depth", { scroll_depth: depth });
        }
      }
    }
    sync();
    window.addEventListener(CONSENT_KEY, sync);
    window.addEventListener("storage", storage);
    window.addEventListener("pageshow", sync);
    document.addEventListener("visibilitychange", sync);
    document.addEventListener("click", handleClick, true);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(CONSENT_KEY, sync);
      window.removeEventListener("storage", storage);
      window.removeEventListener("pageshow", sync);
      document.removeEventListener("visibilitychange", sync);
      document.removeEventListener("click", handleClick, true);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    scrollDepths.current.clear();
    syncMeasurement();
  }, [pathname]);
  return null;
}
