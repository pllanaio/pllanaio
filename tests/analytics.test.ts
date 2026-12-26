import test from "node:test";
import assert from "node:assert/strict";
import { CONSENT_KEY, GA_MEASUREMENT_ID, hasAnalyticsConsent, pushDataLayer, saveChoice, syncMeasurement } from "../lib/tracking";

test("GA4 requires permission, counts each route once and leaves access links and personal data out", (t) => {
  const storage = new Map<string, string>();
  const scripts: { src: string }[] = [];
  const browser = Object.assign(new EventTarget(), {
    localStorage: {
      setItem: (key: string, value: string) => { storage.set(key, value); },
      getItem: (key: string) => storage.get(key) ?? null,
    },
    dataLayer: [] as IArguments[],
  });
  const document = {
    head: { appendChild: (el: { src: string }) => scripts.push(el) },
    createElement: () => ({}), cookie: "", documentElement: { lang: "de" },
    referrer: "https://example.org/?private_referrer",
  };
  const location = { origin: "https://pllana.io", pathname: "/" };
  for (const [key, value] of Object.entries({ window: browser, location, document })) {
    Object.defineProperty(globalThis, key, { configurable: true, value });
    t.after(() => Reflect.deleteProperty(globalThis, key));
  }
  const events = () => browser.dataLayer.filter(entry => entry[0] === "event").map(entry => entry[1]);
  syncMeasurement();
  saveChoice("declined");
  syncMeasurement();
  assert.equal(scripts.length, 0);
  assert.equal(browser.dataLayer.length, 0);
  location.pathname = "/website-check/report/private_token";
  saveChoice("accepted");
  syncMeasurement();
  assert.equal(scripts.length, 0);
  location.pathname = "/";
  syncMeasurement();
  syncMeasurement();
  pushDataLayer("generate_lead", { form_name: "contact", domain: "private_domain", email: "private_email" });
  location.pathname = "/leistungen";
  syncMeasurement();
  assert.deepEqual(events(), ["page_view", "generate_lead", "page_view"]);
  assert.deepEqual(scripts.map(el => el.src), ["https://www.googletagmanager.com/gtag/js?id=" + GA_MEASUREMENT_ID]);
  assert.doesNotMatch(JSON.stringify(browser.dataLayer), /private_/);
  saveChoice("declined");
  syncMeasurement();
  pushDataLayer("phone_click");
  assert.deepEqual(events(), ["page_view", "generate_lead", "page_view"]);
  storage.set(CONSENT_KEY, JSON.stringify({ version: 1, value: "accepted", expires: Date.now() - 1 }));
  assert.equal(hasAnalyticsConsent(), false);
  storage.set(CONSENT_KEY, "invalid");
  assert.equal(hasAnalyticsConsent(), false);
});
