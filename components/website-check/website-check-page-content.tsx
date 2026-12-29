"use client";

import Link from "next/link";
import { Accessibility, Check, Code2, Gauge } from "lucide-react";
import { NorthEast, Search } from "@/components/home/icons";
import { Accordion, PageShell, SectionLabel } from "@/components/interior";
import { useLocale } from "@/components/locale-provider";
import { WebsiteCheckTool } from "@/components/website-check/website-check-tool";
import { getWebsiteCheckTranslation } from "@/lib/website-check/i18n";
import "./website-check.css";

const featureIcons = [Gauge, Search, Accessibility, Code2];

export function WebsiteCheckPageContent() {
  const { locale } = useLocale();
  const t = getWebsiteCheckTranslation(locale);

  return (
    <PageShell lang={locale}>
      <WebsiteCheckTool />

      <ul className="home-width check-benefits" aria-label={t.hero.trustLabel}>
        {t.hero.trust.map((item) => (
          <li key={item}><Check className="size-5 shrink-0" />{item}</li>
        ))}
      </ul>

      <section id="was-wird-geprueft" className="home-width page-section">
        <SectionLabel>{t.scope.eyebrow}</SectionLabel>
        <h2 className="page-title max-w-5xl">{t.scope.title}</h2>
        <div className="check-grid check-areas mt-12">
          {t.scope.cards.map(([title, text], index) => {
            const Icon = featureIcons[index];
            return (
              <article key={title} data-scene="reveal">
                <div>
                  <span className="page-index flex items-center justify-between" aria-hidden="true">
                    <Icon /><span>0{index + 1}</span>
                  </span>
                  <h3 className="check-heading mt-7">{title}</h3>
                  <p className="page-copy">{text}</p>
                </div>
              </article>
            );
          })}
        </div>
        <div className="check-scope">
          <h3 className="check-heading">{t.tool.idleTitle}</h3>
          <p>{t.tool.idleText}</p>
          <a href="#website-check" className="home-more">{t.nav.check}<NorthEast /></a>
        </div>
      </section>

      <section className="page-section page-dark">
        <div className="home-width page-columns">
          <header>
            <SectionLabel>{t.importance.eyebrow}</SectionLabel>
            <h2 className="page-title">{t.importance.title}</h2>
          </header>
          <div className="page-rows">
            {t.importance.items.map(([title, text], index) => (
              <article key={title} data-scene="reveal">
                <span className="page-index" aria-hidden="true">0{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p className="page-copy">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="home-width page-section page-columns">
        <header>
          <SectionLabel>{t.faq.eyebrow}</SectionLabel>
          <h2 className="page-title">{t.faq.title}</h2>
          <Link href="/#kontakt" prefetch={false} className="home-action check-cta mt-8">{t.faq.cta}<NorthEast /></Link>
        </header>
        <Accordion items={t.faq.items.map(([question, answer]) => ({ question, answer }))} />
      </section>
    </PageShell>
  );
}
