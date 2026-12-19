import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { NorthEast } from "@/components/home/icons";
import { Callout, PageHero, PageShell, SectionLabel } from "@/components/interior";
import type { HubContent } from "@/lib/content-hubs";

export function ContentHubPage({ content }: { content: HubContent }) {
  return (
    <PageShell lang="de">
      <PageHero
        label={content.eyebrow}
        title={content.title}
        accent={content.accent}
        art={content.art}
        description={content.summary}
        actions={<a className="home-action" href="#einblicke">{content.introLink}<ArrowRight className="rotate-90" /></a>}
      />
      {content.sections.map((section, index) => {
        const columns = section.items.length === 3 || index === 1;
        return (
          <section key={section.title} id={index === 0 ? "einblicke" : undefined} className={index === 1 ? "page-dark" : undefined}>
            <div className={`home-width page-section ${columns ? "" : "page-columns"}`}>
              <header>
                <SectionLabel>{content.eyebrow}</SectionLabel>
                <h2 className="page-title max-w-5xl">{section.title}</h2>
                {section.intro && <p className="page-copy max-w-3xl">{section.intro}</p>}
              </header>
              <div className={columns ? "page-grid" : "page-rows"}>
                {section.items.map((item, position) => (
                  <article key={item.title} data-scene="reveal">
                    <span className="page-index" aria-hidden="true">{String(position + 1).padStart(2, "0")}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p className="page-copy">{item.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        );
      })}
      <nav className="home-width page-related" aria-label="Weiterführende Themen">
        {content.related.map(({ label, href }) => (
          <Link className="home-more" key={href} href={href} prefetch={false}>{label}<NorthEast /></Link>
        ))}
      </nav>
      <Callout title={content.ctaTitle} text={content.ctaText} href={content.ctaHref} label={content.ctaLabel} />
    </PageShell>
  );
}
