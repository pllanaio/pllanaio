"use client";

import { PageHero, PageShell } from "@/components/interior";
import { useLocale } from "@/components/locale-provider";
import { productsCopy, werkfolioImage, werkfolioSrcSet } from "@/lib/products/content";
import "./products.css";

export function ProductsOverview() {
  const { t, locale } = useLocale();
  const copy = productsCopy[locale];

  return (
    <PageShell lang={locale}>
      <div className="products-intro">
        <PageHero compact title={t.products} description={copy.intro} art="rings" />
      </div>
      <section className="home-width product-overview" aria-labelledby="werkfolio">
        <div>
          <h2 id="werkfolio" className="page-title">
            {/* eslint-disable-next-line @next/next/no-img-element -- Fixed-size vector mark. */}
            <img decoding="async" loading="lazy" src="/werkfolio/mark.svg" alt="" width={64} height={64} />
            Werkfolio
          </h2>
          <p className="page-copy">{copy.description}</p>
          <a className="home-action" href="/produkte/werkfolio">
            {copy.discover}
          </a>
        </div>
        <figure>
          <div className="product-devices">
            <picture>
              <source srcSet={werkfolioSrcSet(locale, "ueberblick")} sizes="(max-width: 840px) 78.4vw, (max-width: 1000px) 42.3vw, min(45.5vw, 756px)" />
              <img decoding="async" src={werkfolioImage(locale, "ueberblick")} width={1440} height={960} alt={copy.overviewAlt} loading="eager" />
            </picture>
            <picture>
              <source srcSet={werkfolioSrcSet(locale, "mobil")} sizes="(max-width: 840px) 20.4vw, min(11.9vw, 197px)" />
              <img decoding="async" src={werkfolioImage(locale, "mobil")} width={390} height={844} alt={copy.mobileAlt} loading="lazy" />
            </picture>
          </div>
          <figcaption>{copy.caption}</figcaption>
        </figure>
      </section>
    </PageShell>
  );
}
