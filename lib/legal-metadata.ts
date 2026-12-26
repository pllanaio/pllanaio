import type { Metadata } from "next";

export function legalMetadata(path: string, title: string, description: string): Metadata {
  const social = {
    title: title + " | Leon Pllana IT-Solutions",
    description,
    images: ["/og-image.png"],
  };
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { ...social, type: "website", url: path, locale: "de_DE", siteName: "Leon Pllana IT-Solutions" },
    twitter: { ...social, card: "summary_large_image" },
  };
}
