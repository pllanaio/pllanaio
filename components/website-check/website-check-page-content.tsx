"use client";

import Link from "next/link";
import { Accordion, PageShell } from "@/components/interior";
import { useLocale } from "@/components/locale-provider";
import { WebsiteCheckTool } from "@/components/website-check/website-check-tool";
import { getWebsiteCheckTranslation } from "@/lib/website-check/i18n";
import "./website-check.css";

export function WebsiteCheckPageContent() {
  const { locale } = useLocale();
  const t = getWebsiteCheckTranslation(locale);

  return (
    <PageShell lang={locale}>
      <WebsiteCheckTool />

      <ul className="home-width check-benefits" aria-label={t.hero.trustLabel}>
        {t.hero.trust.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <section id="was-wird-geprueft" className="home-width page-section">
        <h2 className="page-title max-w-5xl">{t.scope.title}</h2>
        <div className="check-grid check-areas mt-12">
          {t.scope.cards.map(([title, text]) => (
            <article key={title}>
              <h3 className="check-heading">{title}</h3>
              <p className="page-copy">{text}</p>
            </article>
          ))}
        </div>
        <div className="check-scope">
          <h3 className="check-heading">{t.tool.idleTitle}</h3>
          <p>{t.tool.idleText}</p>
          <a href="#website-check" className="home-more">{t.nav.check}</a>
        </div>
      </section>

      <section className="page-section page-dark">
        <div className="home-width page-columns">
          <header>
            <h2 className="page-title">{t.importance.title}</h2>
          </header>
          <div className="page-rows">
            {t.importance.items.map(([title, text]) => (
              <article key={title}>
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
          <h2 className="page-title">{t.faq.eyebrow}</h2>
          <Link href="/#kontakt" prefetch={false} className="home-action check-cta mt-8">{t.faq.cta}</Link>
        </header>
        <Accordion items={t.faq.items.map(([question, answer]) => ({ question, answer }))} />
      </section>
    </PageShell>
  );
}
