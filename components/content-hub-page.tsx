import Link from "next/link";
import { Callout, PageHero, PageShell } from "@/components/interior";
import type { HubContent } from "@/lib/content-hubs";

export function ContentHubPage({ content }: { content: HubContent }) {
  return (
    <PageShell lang="de">
      <PageHero
        title={content.title}
        accent={content.accent}
        art={content.art}
        description={content.summary}
        actions={<a className="home-action" href="#einblicke">{content.introLink}</a>}
      />
      {content.sections.map((section, index) => {
        const columns = section.items.length === 3 || index === 1;
        return (
          <section key={section.title} id={index === 0 ? "einblicke" : undefined} className={index === 1 ? "page-dark" : undefined}>
            <div className={`home-width page-section ${columns ? "" : "page-columns"}`}>
              <header>
                <h2 className="page-title max-w-5xl">{section.title}</h2>
                {section.intro && <p className="page-copy max-w-3xl">{section.intro}</p>}
              </header>
              <div className={columns ? "page-grid" : "page-rows"}>
                {section.items.map((item) => (
                  <article key={item.title}>
                    <h3>{item.title}</h3>
                    <p className="page-copy">{item.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        );
      })}
      <nav className="home-width page-related" aria-label="Weiterführende Themen">
        {content.related.map(({ label, href }) => (
          <Link className="home-more" key={href} href={href} prefetch={false}>{label}</Link>
        ))}
      </nav>
      <Callout title={content.ctaTitle} text={content.ctaText} href={content.ctaHref} label={content.ctaLabel} />
    </PageShell>
  );
}
