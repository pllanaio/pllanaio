// The production Google tag is the destination formerly published by GTM-KVZZWNP3.
// Never inject both the container and this tag. The container sends several page_view events.
export const GA_MEASUREMENT_ID = "G-DMSR34E7CC";
export const CONSENT_KEY = "pllana-cookie-consent";
export type Consent = "accepted" | "declined";
type TrackingParams = Record<string, string | number | boolean | undefined>;
type ConsentChoice = { version: 1; value: Consent; expires: number };
declare global {
  interface Window {
    dataLayer?: unknown[];
    [key: `ga-disable-${string}`]: boolean;
  }
}
const disabled = `ga-disable-${GA_MEASUREMENT_ID}` as const;
const duration = 180 * 24 * 3600;
let memory: ConsentChoice | null = null;
let active = false;
let configured = false;
let lastPath = "";

export function readChoice(): ConsentChoice | null {
  if (typeof window === "undefined") return null;
  try {
    const choice = memory ?? JSON.parse(window.localStorage.getItem(CONSENT_KEY) || "null");
    if (choice?.version === 1 && ["accepted", "declined"].includes(choice.value)
      && Number.isSafeInteger(choice.expires) && choice.expires > Date.now()
      && choice.expires <= Date.now() + duration * 1000) return choice;
  } catch { /* A blocked or invalid preference is never permission to track. */ }
  return null;
}

export function saveChoice(value: Consent) {
  const choice = { version: 1 as const, value, expires: Date.now() + duration * 1000 };
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(choice));
    memory = null;
  } catch { memory = choice; }
  window.dispatchEvent(new Event(CONSENT_KEY));
}

export function hasAnalyticsConsent() {
  return readChoice()?.value === "accepted";
}

// gtag expects the function's arguments object, not a dataLayer event object.
function tag(...args: unknown[]) {
  window.dataLayer ??= [];
  // eslint-disable-next-line prefer-rest-params -- the Google tag requires Arguments, not an Array
  if (args.length) window.dataLayer.push(arguments);
}

function context() {
  const path = location.pathname;
  return {
    page_location: location.origin + path,
    page_referrer: document.referrer ? new URL(document.referrer).origin : "",
    site_language: document.documentElement.lang,
    site_name: "pllana",
  };
}

const denied = {
  ad_storage: "denied", ad_user_data: "denied",
  ad_personalization: "denied", analytics_storage: "denied",
};

export function syncMeasurement() {
  if (typeof window === "undefined" || location.origin !== "https://pllana.io") return;
  // Reports contain individual access tokens. Never start the tag on a private route.
  const privatePage = /^\/website-check\/(report|confirm-marketing)(?:\/|$)/.test(location.pathname);
  const granted = !privatePage && hasAnalyticsConsent();
  window[disabled] = !granted;
  if (!granted) {
    if (active) tag("consent", "update", denied);
    active = false;
    lastPath = "";
    if (privatePage && hasAnalyticsConsent()) return;
    let cookies;
    try { cookies = document.cookie; } catch { return; }
    for (const part of cookies.split(";")) {
      const name = part.split("=")[0].trim();
      if (name !== "_ga" && name !== "_ga_" + GA_MEASUREMENT_ID.slice(2)) continue;
      for (const domain of ["", "; Domain=pllana.io"])
        document.cookie = name + "=; Max-Age=0; Path=/; Secure; SameSite=Lax" + domain;
    }
    return;
  }
  if (active) return measurePage();
  active = true;
  if (!configured) {
    tag("consent", "default", denied);
    tag("js", new Date());
  }
  tag("consent", "update", { ...denied, analytics_storage: "granted" });
  if (!configured) {
    configured = true;
    tag("config", GA_MEASUREMENT_ID, {
      ...context(), send_page_view: false, allow_google_signals: false,
      allow_ad_personalization_signals: false, allow_enhanced_conversions: false,
      cookie_domain: "none", cookie_update: false, cookie_expires: duration,
      cookie_flags: "SameSite=Lax;Secure",
    });
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_MEASUREMENT_ID;
    document.head.appendChild(script);
  }
  measurePage();
}

function measurePage() {
  // Explicit page views for the initial document and Next.js client navigation.
  if (lastPath === location.pathname) return;
  lastPath = location.pathname;
  pushDataLayer("page_view");
}

export function pushDataLayer(event: string, params: TrackingParams = {}) {
  if (!active || !hasAnalyticsConsent()) return;
  // No user-entered data, raw links, labels, domains, query strings or report IDs.
  const safe = Object.fromEntries(Object.entries(params).filter(([key, value]) =>
    ["strategy", "error_code", "form_name", "language", "source", "scroll_depth"].includes(key)
      && /^[a-z0-9_-]{1,48}$/i.test(String(value)) && value !== undefined));
  tag("event", event === "404_view" ? "page_not_found" : event, {
    ...context(), ...safe, send_to: GA_MEASUREMENT_ID,
  });
}
