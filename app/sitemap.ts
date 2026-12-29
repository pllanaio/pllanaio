import type { MetadataRoute } from "next";
import { hubs } from "../lib/content-hubs";
import { siteUrl } from "../lib/page-seo";
import { getServiceSitemapEntries } from "../lib/services/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  // Only canonical public URLs. Locale preferences do not create separate pages.
  const pages = [
    "produkte",
    "produkte/werkfolio",
    "pakete",
    ...Object.keys(hubs),
    "referenzen",
    "faq",
  ];
  const legal = ["impressum", "datenschutz", "agb", "cookie-richtlinie"];

  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/website-check`, changeFrequency: "monthly", priority: 0.9 },
    ...getServiceSitemapEntries(),
    ...pages.map((path) => ({
      url: `${siteUrl}/${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...legal.map((path) => ({
      url: `${siteUrl}/${path}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
