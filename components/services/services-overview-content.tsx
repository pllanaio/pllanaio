"use client";

import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { NorthEast } from "@/components/home/icons";
import { PageHero, PageShell } from "@/components/interior";
import { useLocale } from "@/components/locale-provider";
import { ServiceMark } from "./service-mark";
import { ServicePricePreview } from "@/components/services/service-price-preview";
import { serviceLinks } from "@/lib/services/catalog";
import { servicesUiCopy } from "@/lib/services/ui-copy";
import "./services.css";

export function ServicesOverviewContent() {
  const { locale } = useLocale();
  const copy = servicesUiCopy[locale];

  return (
    <PageShell>
      <PageHero
        label={copy.services}
        title={copy.heading}
        accent={copy.accent}
        description={copy.intro}
        art="stack"
        actions={<a className="home-action" href="#leistungen">{copy.discover}<ArrowRight className="rotate-90" /></a>}
      />
      <section id="leistungen" aria-label={copy.services} className="service-directory home-width">
        {serviceLinks.map((service) => (
          <Link className="service-entry" key={service.slug} href={service.href} prefetch={false}>
            <ServiceMark packageId={service.packageId} />
            <div>
              <h2>{service.name}</h2>
              <p>{copy.summaries[service.packageId]}</p>
            </div>
            <ServicePricePreview packageId={service.packageId} compact />
            <span className="service-arrow"><NorthEast /></span>
          </Link>
        ))}
        <div className="flex flex-wrap items-center justify-between gap-5 pt-8">
          <p className="text-sm text-muted-foreground">{copy.net}</p>
          <Link href="/pakete" prefetch={false} className="home-more">{copy.packageLink}<NorthEast /></Link>
        </div>
      </section>
      <section className="page-section page-dark service-band">
        <div className="home-width service-columns">
          <div>
            <h2 className="page-title">{copy.regionalTitle}</h2>
            <p className="page-copy">{copy.regionalText}</p>
            <p className="service-region"><MapPin aria-hidden="true" />{copy.region}</p>
          </div>
          <div>
            <h2 className="page-title">{copy.overviewHelp}</h2>
            <p className="page-copy">{copy.overviewHelpText}</p>
            <Link href="/#kontakt" prefetch={false} className="home-action mt-7">{copy.contact}<NorthEast /></Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
