import assert from "node:assert/strict";
import test from "node:test";
import { berlinYear, subscribeYear } from "../lib/copyright-year";

test("the copyright changes at midnight in Berlin, independently of the visitor's timezone", (t) => {
  let now = 0;
  t.mock.method(Date, "now", () => now);
  for (const year of [2026, 2027, 2028]) {
    now = Date.UTC(year, 11, 31, 22, 59, 59, 999);
    assert.equal(berlinYear(), year);
    now++;
    assert.equal(berlinYear(), year + 1);
  }
});

test("an open tab updates on New Year and after sleep, and removes its timer on unmount", (t) => {
  let now = Date.UTC(2026, 11, 31, 22, 59, 59);
  t.mock.method(Date, "now", () => now);
  let wake: (() => void) | undefined;
  let delay = 0;
  const browser = Object.assign(new EventTarget(), {
    setTimeout(callback: () => void, ms: number) {
      wake = callback;
      delay = ms;
      return 1;
    },
    clearTimeout() { wake = undefined; },
  });
  const page = new EventTarget();
  for (const [key, value] of Object.entries({ window: browser, document: page })) {
    Object.defineProperty(globalThis, key, { configurable: true, value });
    t.after(() => Reflect.deleteProperty(globalThis, key));
  }
  const years: number[] = [];
  const unsubscribe = subscribeYear(() => years.push(berlinYear()));
  assert.equal(delay, 1000);
  now += delay;
  wake!();
  assert.deepEqual(years, [2027]);
  assert.ok(delay > 1000 && delay <= 2_147_483_647);
  now = Date.UTC(2028, 0, 2);
  page.dispatchEvent(new Event("visibilitychange"));
  unsubscribe();
  browser.dispatchEvent(new Event("pageshow"));
  assert.deepEqual(years, [2027, 2028]);
  assert.equal(wake, undefined);
});
