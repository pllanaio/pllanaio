import type { MetadataRoute } from "next";
import { getServiceSitemapEntries } from "@/lib/services/seo";

const siteUrl = "https://pllana.io";

export default function sitemap(): MetadataRoute.Sitemap {
  // Language preferences are applied in the browser. Only list canonical pages.
  return [
    {
      url: siteUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/website-check`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...getServiceSitemapEntries(),
    ...[
      "produkte",
      "produkte/werkfolio",
      "pakete",
      "strategische-digitalisierung",
      "kompetenzen",
      "referenzen",
      "it-risiken",
      "ueber-uns",
      "faq",
    ].map((path) => ({
      url: `${siteUrl}/${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    {
      url: `${siteUrl}/impressum`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteUrl}/datenschutz`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteUrl}/agb`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteUrl}/cookie-richtlinie`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
