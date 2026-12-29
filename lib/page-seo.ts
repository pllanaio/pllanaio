import type { Metadata } from "next";

export const siteUrl = "https://pllana.io";
export const businessName = "Leon Pllana IT-Solutions";
export const publisher = { "@id": `${siteUrl}/#organization` };
export const website = { "@id": `${siteUrl}/#website` };

export function pageMetadata(title: string, description: string, url: string): Metadata {
  const fullTitle = `${title} | ${businessName}`;

  return {
    title: { absolute: fullTitle },
    description,
    // The locale switch is client-side. These pages have one indexable German URL.
    alternates: { canonical: url, languages: {} },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: businessName,
      locale: "de_DE",
      type: "website",
      images: [{ url: `${siteUrl}/og-image.png`, width: 1200, height: 630, alt: businessName }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${siteUrl}/og-image.png`],
    },
  };
}

// Token links should not inherit the homepage canonical or social previews.
export function privatePageMetadata(title: string): Metadata {
  return {
    title,
    robots: { index: false, follow: false },
    referrer: "no-referrer",
    alternates: null,
    openGraph: null,
    twitter: null,
  };
}

export function breadcrumbs(items: readonly { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function questions(items: readonly { question: string; answer: string }[]) {
  return items.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  }));
}

export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
