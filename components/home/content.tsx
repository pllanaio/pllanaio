"use client";

import Link from "next/link";
import { DeferredContactForm } from "@/components/deferred-contact-form";
import { GlassObject } from "@/components/glass/object";
import { homeCopy } from "@/components/home/copy";
import { Hero } from "@/components/home/hero";
import { ChevronRight } from "lucide-react";
import { ScrollMotion } from "@/components/home/scroll-motion";
import { useLocale } from "@/components/locale-provider";
import { contactEmail, partnerCompanies } from "@/lib/site-content";

function References() {
  const { locale } = useLocale();
  return (
    <section id="referenzen" className="home-clients">
      <div className="home-width">
        <Link href="/referenzen" prefetch={false}>
          <h2>{homeCopy[locale].clients}</h2>
        </Link>
        {partnerCompanies.map((partner) => (
          <a key={partner.name} href={partner.url} target="_blank" rel="noreferrer" aria-label={`${partner.name} – Website öffnen`}>
            {partner.logo && (
              // eslint-disable-next-line @next/next/no-img-element -- The browser selects a pre-sized WebP or the original SVG.
              <img src={partner.logo} srcSet={partner.logoSrcSet} alt={partner.name} width={partner.width} height={partner.height}
                loading="lazy" decoding="async" sizes={partner.logoSrcSet && "(max-width: 600px) 42vw, 190px"} />
            )}
            {partner.credit && <small>{partner.credit}</small>}
          </a>
        ))}
      </div>
    </section>
  );
}

const servicePages = ["/strategische-digitalisierung", "/leistungen/cloud-app-care", "/leistungen/individual-care"];

function Services() {
  const { locale } = useLocale();
  const copy = homeCopy[locale];

  return (
    <section id="leistungen" className="home-services">
      <div className="home-width">
        <div className="service-heading">
          <h2>{copy.servicesTitle}</h2>
        </div>
        <div className="service-story" data-scene="services">
          <div className="service-visual"><GlassObject shape="loop" /></div>
          <div className="service-list">
            {copy.services.map(([title, text], index) => (
              <Link key={title} className="service-line" href={servicePages[index]} prefetch={false}>
                <div><h3>{title}</h3><p>{text}</p></div>
                <ChevronRight aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
        <p className="home-product">
          {copy.werkfolio[0]} <a href="/produkte/werkfolio">{copy.werkfolio[1]}</a> {copy.werkfolio[2]}
        </p>
        <Link href="/leistungen" prefetch={false} className="home-action home-outline">{copy.allServices}</Link>
      </div>
    </section>
  );
}

function Approach() {
  const { locale } = useLocale();
  const copy = homeCopy[locale];
  return (
    <section id="denkweise" className="home-width home-approach">
      <h2>{copy.approachTitle}</h2>
      <div className="approach-steps">
        {copy.approach.map(([title, text]) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <Link href="/ueber-uns" prefetch={false} className="home-more">{copy.more}</Link>
    </section>
  );
}

function WebsiteCheck() {
  const { locale } = useLocale();
  const copy = homeCopy[locale];
  return (
    <section className="home-check" data-scene="check">
      <div className="home-width">
        <div>
          <h2>{copy.checkTitle}</h2>
          <p>{copy.checkText}</p>
          <Link className="home-action" href="/website-check" prefetch={false}>{copy.checkCta}</Link>
        </div>
        <GlassObject shape="orb" />
      </div>
    </section>
  );
}

function Contact() {
  const { locale } = useLocale();
  const copy = homeCopy[locale];
  return (
    <section id="kontakt" className="home-width home-contact">
      <div>
        <h2>{copy.contactTitle}</h2>
        <p>{copy.contactText}</p>
        <a className="home-more" href={`mailto:${contactEmail}`}>{contactEmail}</a>
      </div>
      <DeferredContactForm title={copy.contactTitle} />
    </section>
  );
}

export function HomeContent() {
  return (
    <>
      <ScrollMotion />
      <Hero />
      <References />
      <Services />
      <Approach />
      <WebsiteCheck />
      <Contact />
    </>
  );
}
