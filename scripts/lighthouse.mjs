/**
 * Run after npm run build && npm start, with Chrome installed.
 * node scripts/lighthouse.mjs [origin] [path ...]
 * Uses the public sitemap by default. Example for a focused three-run check:
 * RUNS=3 node scripts/lighthouse.mjs http://localhost:3000 / /leistungen
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

const [, , host = "http://localhost:3000", ...paths] = process.argv;
const { origin } = new URL(host);
const count = Number(process.env.RUNS ?? 1);
if (!Number.isSafeInteger(count) || count < 1) throw new Error("RUNS must be a positive integer");
if (!paths.length) {
  const response = await fetch(origin + "/sitemap.xml");
  if (!response.ok) throw new Error("Missing sitemap: HTTP " + response.status);
  for (const [, location] of (await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g)) {
    paths.push(new URL(location).pathname);
  }
}
if (!paths.length) throw new Error("Empty sitemap");

const categories = ["performance", "accessibility", "best-practices", "seo"];
const output = join(tmpdir(), "pllana-lighthouse-" + Date.now());
mkdirSync(output);
console.log("Lighthouse JSON:", output);
const results = [];
for (const path of paths) {
  const url = new URL(path, origin);
  if (url.origin !== origin) throw new Error("Unexpected URL: " + path);
  for (const mode of ["mobile", "desktop"]) {
    const scores = [];
    for (let run = 1; run <= count; run++) {
      const file = join(output, [encodeURIComponent(path), mode, run].join("-") + ".json");
      const flags = [
        url.href, "--quiet", "--output=json", "--output-path=" + file,
        "--only-categories=" + categories.join(","),
        "--chrome-flags=--headless " + (process.env.CHROME_FLAGS ?? ""),
      ];
      if (mode === "desktop") flags.push("--preset=desktop");
      // Keep the audit runner outside the production dependency tree.
      execFileSync("npx", ["--yes", "lighthouse@13.9.1", ...flags], { stdio: "inherit" });
      const report = JSON.parse(readFileSync(file, "utf8"));
      if (report.runtimeError) throw new Error(report.runtimeError.message);
      scores.push(categories.map((key) => {
        const value = report.categories[key].score;
        if (value == null) throw new Error("Missing score for " + key);
        return Math.round(value * 100);
      }));
    }
    const medians = categories.map((key, i) => {
      const values = scores.map(row => row[i]).sort((a, b) => a - b);
      return [key, (values[Math.floor((count - 1) / 2)] + values[Math.floor(count / 2)]) / 2];
    });
    const result = { path, mode, ...Object.fromEntries(medians) };
    results.push(result);
    console.log(path, mode, ...medians.map(([, score]) => score));
  }
}
console.table(results);
writeFileSync(join(output, "summary.json"), JSON.stringify(results, null, 2));
