"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero, PageShell } from "@/components/interior";
import { useLocale } from "@/components/locale-provider";
import { productsCopy, werkfolioImage } from "@/lib/products/content";
import "./products.css";

export function ProductsOverview() {
  const { t, locale } = useLocale();
  const copy = productsCopy[locale];

  return (
    <PageShell lang={locale}>
      <div className="products-intro">
        <PageHero compact label={copy.label} title={t.products} description={copy.intro} art="rings" />
      </div>
      <section className="home-width product-overview" aria-labelledby="werkfolio">
        <div>
          <h2 id="werkfolio" className="page-title">
            <Image src="/werkfolio/mark.svg" alt="" width={64} height={64} unoptimized />
            Werkfolio
          </h2>
          <p className="page-copy">{copy.description}</p>
          <Link className="home-action" href="/produkte/werkfolio" prefetch={false}>
            {copy.discover}<ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <figure>
          <div className="product-devices">
            <Image src={werkfolioImage(locale, "ueberblick")} width={1440} height={960} alt={copy.overviewAlt} unoptimized loading="eager" />
            <Image src={werkfolioImage(locale, "mobil")} width={390} height={844} alt={copy.mobileAlt} unoptimized loading="eager" />
          </div>
          <figcaption>{copy.caption}</figcaption>
        </figure>
      </section>
    </PageShell>
  );
}
