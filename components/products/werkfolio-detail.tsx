"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowLeft, ArrowDown, CalendarDays, ChartNoAxesColumn, FileText, Folder,
  Layers, Maximize2, Smartphone, type LucideIcon,
} from "lucide-react";
import { NorthEast } from "@/components/home/icons";
import { Callout, PageShell, SectionLabel } from "@/components/interior";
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

const views = ["ergebnis", "ueberblick", "mobil"] as const;
const viewLabels = {
  de: { ergebnis: "Ergebnis", ueberblick: "Übersicht", mobil: "Mobil", zoom: "Vollbild in neuem Tab öffnen" },
  en: { ergebnis: "Job cost", ueberblick: "Overview", mobil: "Mobile", zoom: "Open full size in a new tab" },
  sq: { ergebnis: "Rezultati", ueberblick: "Pasqyra", mobil: "Telefon", zoom: "Hap imazhin e plotë në një skedë të re" },
};

function ProductPreview() {
  const { locale } = useLocale();
  const [view, setView] = useState<typeof views[number]>("ergebnis");
  const labels = viewLabels[locale];
  const { caption, overviewAlt, mobileAlt } = productsCopy[locale];
  const alt = { ergebnis: werkfolioCopy[locale].resultAlt, ueberblick: overviewAlt, mobil: mobileAlt };
  const src = werkfolioImage(locale, view);

  return (
    <figure className="product-preview">
      <div className="product-window">
        <div className="product-toolbar" role="group" aria-label={caption}>
          {views.map((id) => (
            <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}>
              {labels[id]}
            </button>
          ))}
          <a href={src} target="_blank" rel="noreferrer" aria-label={labels.zoom} title={labels.zoom}>
            <Maximize2 size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="product-screen" aria-live="polite" aria-atomic="true">
          <picture>
            {view === "ergebnis" && locale === "de" && (
              <source media="(max-width: 640px)" srcSet="/werkfolio/de/ergebnis-small.webp" />
            )}
            <Image
              key={src}
              src={src}
              width={view === "mobil" ? 390 : 1440}
              height={view === "mobil" ? 844 : 960}
              alt={alt[view]}
              unoptimized
              fetchPriority="high"
              loading="eager"
            />
          </picture>
        </div>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function WerkfolioDetail() {
  const { t, locale } = useLocale();
  const copy = werkfolioCopy[locale];
  const site = werkfolioUrls[locale];
  const demo = `${site}demo/`;

  return (
    <PageShell lang={locale}>
      <section className="page-dark werkfolio-hero" data-scene="hero">
        <div className="home-width">
          <div className="page-message">
            <a href="/produkte" className="product-back">
              <ArrowLeft aria-hidden="true" />{t.products}
            </a>
            <h1>Werkfolio</h1>
            <p className="page-intro">{copy.intro}</p>
            <div className="page-actions">
              <a className="home-action" href="#funktionen">{copy.seeFeatures}<ArrowDown aria-hidden="true" /></a>
              <a className="home-action home-outline" href={site}>{copy.visit}<NorthEast /></a>
            </div>
          </div>
          <ProductPreview />
        </div>
      </section>
      <section id="funktionen" className="home-width page-section page-columns product-features" aria-labelledby="feature-title">
        <header>
          <SectionLabel>{copy.label}</SectionLabel>
          <h2 id="feature-title" className="page-title">{copy.heading}</h2>
          <a className="home-more" href={demo}>{copy.demo}<NorthEast /></a>
        </header>
        <div className="product-feature-list">
          {featureIds.map((id) => {
            const [title, text] = copy.features[id];
            const Icon = featureIcons[id];
            return (
              <article key={id} data-scene="reveal">
                <div>
                  <Icon aria-hidden="true" />
                  <div>
                    <h3>
                      <a href={`${demo}#${id}`}>{title}<span className="sr-only"> – {copy.demo}</span><NorthEast /></a>
                    </h3>
                    <p className="page-copy">{text}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <Callout title={copy.tryTitle} text={copy.tryText} label={copy.demo} href={demo} />
    </PageShell>
  );
}
