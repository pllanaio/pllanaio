"use client";

import Image from "next/image";
import {
  ArrowLeft, ArrowRight, CalendarDays, ChartNoAxesColumn, FileText, Folder,
  Layers, Smartphone, type LucideIcon,
} from "lucide-react";
import { NorthEast } from "@/components/home/icons";
import { PageShell, SectionLabel } from "@/components/interior";
import { useLocale } from "@/components/locale-provider";
import { featureIds, productsCopy, werkfolioCopy, werkfolioImage, type FeatureId } from "@/lib/products/content";
import { werkfolioUrls } from "@/lib/site-content";
import "./products.css";

const featureIcons = {
  angebot: FileText,
  kalender: CalendarDays,
  zeiten: Smartphone,
  akte: Folder,
  berichte: Layers,
  ergebnis: ChartNoAxesColumn,
} satisfies Record<FeatureId, LucideIcon>;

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
            <a href="/produkte" className="product-back">
              <ArrowLeft aria-hidden="true" />{t.products}
            </a>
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
            const Icon = featureIcons[id];
            return (
              <article key={id}>
                <Icon aria-hidden="true" />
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
