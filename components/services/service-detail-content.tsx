"use client";

import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { DisclosureIcon, NorthEast } from "@/components/home/icons";
import { Accordion, PageHero, PageShell, SectionLabel } from "@/components/interior";
import { useLocale } from "@/components/locale-provider";
import { ServicePackageCard, ServiceTerms } from "@/components/service-packages";
import { ServiceContact } from "@/components/services/service-contact";
import { ServicePricePreview } from "@/components/services/service-price-preview";
import { serviceLinks } from "@/lib/services/catalog";
import { servicesUiCopy } from "@/lib/services/ui-copy";
import type { ServicePage } from "@/lib/services/types";
import "./services.css";

const serviceArt = { web: "loop", workplace: "cube", cloud: "orb", individual: "helix" } as const;

type SectionProps = {
  title: string;
  items: readonly { title: string; text: string }[];
};

function ServiceSteps({ title, items }: SectionProps) {
  return (
    <section className="home-width page-section border-t border-border">
      <h2 className="page-title max-w-5xl">{title}</h2>
      <div className="page-grid">
        {items.map((item, index) => (
          <article key={item.title}>
            <span className="page-index">0{index + 1}</span>
            <h3>{item.title}</h3>
            <p className="page-copy">{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ServiceDetailContent({ service }: { service: ServicePage }) {
  const { locale } = useLocale();
  const copy = service.copy[locale];
  const ui = servicesUiCopy[locale];
  const { packageId } = service;
  const pricingTitle = packageId === "individual" ? ui.individualPricingTitle : packageId === "cloud" ? ui.carePricingTitle : ui.pricingTitle;
  const pricingText = packageId === "individual" ? ui.individualPricingText : packageId === "cloud" ? ui.carePricingText : ui.pricingText;

  return (
    <PageShell>
      <PageHero
        label={ui.services}
        title={service.name.replace(/ Care$/, "")}
        accent="Care."
        art={serviceArt[packageId]}
        description={ui.summaries[packageId]}
        actions={
          <>
            <a className="home-action" href="#paket-konfigurieren">{ui.configure}<ArrowRight className="rotate-90" /></a>
            <a className="home-action home-outline" href="#leistungsumfang">{ui.viewScope}</a>
          </>
        }
      >
        <ServicePricePreview packageId={packageId} />
      </PageHero>

      <section className="home-width page-section service-columns">
        <div>
          <h2 className="page-title">{copy.heading}</h2>
          <p className="page-copy">{copy.intro}</p>
        </div>
        <div>
          <h3 className="service-subtitle">{copy.problemsTitle}</h3>
          <ul className="mt-6 border-y border-border divide-y divide-border">
            {copy.problems.map((problem, index) => (
              <li key={problem} className="flex items-baseline gap-5 py-5 leading-7">
                <span aria-hidden="true" className="page-index">0{index + 1}</span>
                {problem}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ServiceSteps title={copy.benefitsTitle} items={copy.benefits} />

      <section id="leistungsumfang" className="page-section page-dark service-band">
        <div className="home-width service-columns">
          <div className="service-scope">
            <h2 className="page-title">{copy.deliverablesTitle}</h2>
            <a href="#paket-konfigurieren" className="home-more mt-6">{ui.configure}<ArrowRight className="rotate-90" /></a>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {copy.deliverables.map((item) => (
              <article key={item.title} className="service-deliverable" data-scene="reveal">
                <h3 className="service-subtitle">{item.title}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="paket-konfigurieren" className="home-width page-section">
        <SectionLabel>{ui.pricing}</SectionLabel>
        <h2 className="page-title max-w-5xl">{pricingTitle}</h2>
        <p className="page-copy max-w-3xl">{pricingText}</p>
        <ServicePackageCard packageId={packageId} showDetailLink={false} />
        {packageId !== "individual" && (
          <details className="offer-terms">
            <summary>{ui.conditions}<DisclosureIcon /></summary>
            <ServiceTerms />
          </details>
        )}
      </section>

      <ServiceSteps title={copy.processTitle} items={copy.process} />

      <section className="home-width page-section service-columns border-t border-border">
        <h2 className="page-title">{copy.faqTitle}</h2>
        <Accordion items={copy.faqs} />
      </section>

      <section className="page-section page-dark service-band">
        <div className="home-width service-columns">
          <div>
            <h2 className="page-title">{ui.regionalTitle}</h2>
            <p className="page-copy">{ui.regionalText}</p>
            <p className="service-region"><MapPin aria-hidden="true" />{ui.region}</p>
          </div>
          <div>
            <h2 className="service-subtitle">{ui.related}</h2>
            <ul className="mt-6 divide-y divide-border border-y border-border">
              {serviceLinks.filter((item) => item.slug !== service.slug).map((item) => (
                <li key={item.slug}>
                  <Link prefetch={false} href={item.href} className="service-related">
                    {item.name}<NorthEast size={20} strokeWidth="var(--icon-medium)" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link prefetch={false} href="/leistungen" className="home-action home-outline mt-7">{ui.overview}<NorthEast /></Link>
          </div>
        </div>
      </section>

      <ServiceContact title={copy.ctaTitle} text={copy.ctaText} />
    </PageShell>
  );
}
