"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { NorthEast } from "@/components/home/icons";
import { PageShell, SectionLabel } from "@/components/interior";
import { useLocale } from "@/components/locale-provider";
import { featureIds, productsCopy, werkfolioCopy, werkfolioImage, type FeatureId } from "@/lib/products/content";
import { werkfolioUrls } from "@/lib/site-content";
import "./products.css";

const featureIcons = {
  angebot: <path d="M5 2h9l5 5v15H5zM14 2v6h5M9 13h6M9 17h4" />,
  kalender: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 2v6m10-6v6M3 11h18" /></>,
  zeiten: <><rect x="5" y="2" width="14" height="20" rx="2" /><path d="M10 18h4" /></>,
  akte: <path d="M2 7a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" />,
  berichte: <path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5" />,
  ergebnis: <path d="M4 21v-4m5 4v-8m5 8V9m5 12V4" />,
} satisfies Record<FeatureId, React.ReactNode>;

export function WerkfolioDetail() {
  const { t, locale } = useLocale();
  const copy = werkfolioCopy[locale];
  const site = werkfolioUrls[locale];
  const demo = `${site}demo/`;

  return (
    <PageShell lang={locale}>
      <section className="page-dark werkfolio-hero">
        <div className="home-width">
          <div className="page-message">
            <Link href="/produkte" className="product-back" prefetch={false}>
              <ArrowLeft aria-hidden="true" />{t.products}
            </Link>
            <h1>Werkfolio</h1>
            <p className="page-intro">{copy.intro}</p>
            <div className="page-actions">
              <a className="home-action" href="#funktionen">{copy.seeFeatures}<ArrowRight aria-hidden="true" className="rotate-90" /></a>
              <a className="home-action home-outline" href={site}>{copy.visit}<NorthEast /></a>
            </div>
          </div>
          <figure>
            <Image src={werkfolioImage(locale, "ergebnis")} width={1440} height={960} alt={copy.resultAlt} unoptimized fetchPriority="high" loading="eager" />
            <figcaption>{productsCopy[locale].caption}</figcaption>
          </figure>
        </div>
      </section>
      <section id="funktionen" className="home-width product-features" aria-labelledby="feature-title">
        <SectionLabel>{copy.label}</SectionLabel>
        <h2 id="feature-title" className="page-title">{copy.heading}</h2>
        <div className="page-grid">
          {featureIds.map((id) => {
            const [title, text] = copy.features[id];
            return (
              <article key={id}>
                <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true">
                  {featureIcons[id]}
                </svg>
                <div>
                  <h3>
                    <a href={`${demo}#${id}`}>{title}<span className="sr-only"> – {copy.demo}</span><NorthEast /></a>
                  </h3>
                  <p className="page-copy">{text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <section className="product-demo page-dark">
        <div>
          <h2 className="page-title">{copy.tryTitle}</h2>
          <p className="page-copy">{copy.tryText}</p>
        </div>
        <a className="home-action" href={demo}>{copy.demo}<NorthEast /></a>
      </section>
    </PageShell>
  );
}
