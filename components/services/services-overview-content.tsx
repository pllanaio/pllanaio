"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PageHero, PageShell } from "@/components/interior";
import { useLocale } from "@/components/locale-provider";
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
        title={copy.heading}
        accent={copy.accent}
        description={copy.intro}
        art="stack"
        actions={<a className="home-action" href="#leistungen">{copy.discover}</a>}
      />
      <section id="leistungen" aria-label={copy.services} className="service-directory home-width">
        {serviceLinks.map((service) => (
          <Link className="service-entry" key={service.slug} href={service.href} prefetch={false}>
            <div>
              <h2>{service.name}</h2>
              <p>{copy.summaries[service.packageId]}</p>
            </div>
            <ServicePricePreview packageId={service.packageId} compact />
            <ChevronRight className="service-chevron" size={22} aria-hidden="true" />
          </Link>
        ))}
        <div className="flex flex-wrap items-center justify-between gap-5 pt-8">
          <p className="text-sm text-muted-foreground">{copy.net}</p>
          <Link href="/pakete" prefetch={false} className="home-more">{copy.packageLink}</Link>
        </div>
      </section>
      <section className="page-section page-dark service-band">
        <div className="home-width service-columns">
          <div>
            <h2 className="page-title">{copy.regionalTitle}</h2>
            <p className="page-copy">{copy.regionalText}</p>
          </div>
          <div>
            <h2 className="page-title">{copy.overviewHelp}</h2>
            <p className="page-copy">{copy.overviewHelpText}</p>
            <Link href="/#kontakt" prefetch={false} className="home-action mt-7">{copy.contact}</Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
