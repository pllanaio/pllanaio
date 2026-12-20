"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { PageHero, PageShell } from "@/components/interior";
import { useLocale } from "@/components/locale-provider";
import "./legal.css";

export type LegalContent = {
  title: string;
  description: string;
  sections: { id: string; title: string; paragraphs: string[] }[];
};

const legalChrome = {
  de: {
    eyebrow: "Rechtliches",
    back: "Zurück zur Startseite",
    contents: "Inhalt",
    updatedAt: "Stand: Juni 2026",
  },
  en: {
    eyebrow: "Legal",
    back: "Back to homepage",
    contents: "Contents",
    updatedAt: "Last updated: June 2026",
  },
  sq: {
    eyebrow: "Ligjore",
    back: "Kthehu në faqen kryesore",
    contents: "Përmbajtja",
    updatedAt: "Përditësuar: Qershor 2026",
  },
};

function legalArtwork(pathname: string) {
  switch (pathname) {
    case "/datenschutz": return "cube";
    case "/cookie-richtlinie": return "orb";
    case "/impressum": return "arch";
    default: return "rings";
  }
}

export function LegalPage({ content, initialLocale }: { content: Record<Locale, LegalContent>; initialLocale: Locale }) {
  const preference = useLocale();
  const locale = preference.initialized ? preference.locale : initialLocale;
  const { title, description, sections } = content[locale];
  const chrome = legalChrome[locale];
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);

  return (
    <PageShell lang={locale}>
      <div className="legal-heading" data-document={pathname}>
        <PageHero compact label={chrome.eyebrow} title={title} description={description} art={legalArtwork(pathname)}>
          <p className="legal-date">{chrome.updatedAt}</p>
        </PageHero>
      </div>

      <div className="home-width page-section legal-layout">
        <nav className="legal-contents" aria-label={`${chrome.contents} · ${title}`}>
          <p className="home-label">{chrome.contents}</p>
          <button type="button" aria-expanded={expanded} aria-controls="legal-index" onClick={() => setExpanded(!expanded)}>
            <span className="home-label">{chrome.contents}</span>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          <ol id="legal-index">
            {sections.map(({ id, title }, index) => (
              <li key={id}>
                <a href={`#${id}`} onClick={() => setExpanded(false)}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  {title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="legal-text">
          {sections.map((section, index) => (
            <section key={section.id} id={section.id} tabIndex={-1}>
              <span className="page-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h2>{section.title}</h2>
              <div>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="whitespace-pre-line">{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
          <Link prefetch={false} href="/" className="home-more">
            <ArrowLeft /> {chrome.back}
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
