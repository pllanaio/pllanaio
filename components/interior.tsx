import { GlassObject } from "@/components/glass/object";
import type { Shape } from "@/components/glass/geometry";
import Link from "next/link";
import type { ReactNode } from "react";
import { DisclosureIcon } from "@/components/home/icons";
import { ScrollMotion } from "@/components/home/scroll-motion";

export function PageShell({ children, lang }: { children: ReactNode; lang?: string }) {
  return (
    <main className="interior" lang={lang}>
      <ScrollMotion />
      {children}
    </main>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="home-label">{children}</p>;
}

type HeroProps = {
  label?: string;
  title: string;
  titleId?: string;
  accent?: string;
  description?: ReactNode;
  art: Shape;
  compact?: boolean;
  preload?: boolean;
  actions?: ReactNode;
  children?: ReactNode;
};

export function PageHero({ label, title, titleId, accent, description, art, compact, preload = true, actions, children }: HeroProps) {
  return (
    <section className="page-hero page-dark" data-scene="hero" data-compact={compact || undefined}>
      <link rel="preload" as="image" href="/home/traces.svg" fetchPriority="high" />
      <div className="home-width">
        <div className="page-message">
          {label && <SectionLabel>{label}</SectionLabel>}
          <h1 id={titleId}>
            {title}{accent && <> <span>{accent}</span></>}
          </h1>
          {description && <p className="page-intro">{description}</p>}
          {children}
          {actions && <div className="page-actions">{actions}</div>}
        </div>
        <div className="page-art" aria-hidden="true">
          <GlassObject shape={art} hero preload={preload} compact={compact} />
        </div>
      </div>
    </section>
  );
}

export function Accordion({ items }: { items: readonly { question: string; answer: string }[] }) {
  return (
    <div className="page-accordion">
      {items.map(({ question, answer }) => (
        <details key={question}>
          <summary>{question}<DisclosureIcon /></summary>
          <p className="page-copy">{answer}</p>
        </details>
      ))}
    </div>
  );
}

export function Callout({ title, text, label, href }: { title: string; text: string; label: string; href: string }) {
  return (
    <section className="page-callout page-dark">
      <div className="home-width page-section">
        <div>
          <h2 className="page-title">{title}</h2>
          <p className="page-copy">{text}</p>
        </div>
        <Link prefetch={false} href={href} className="home-action">{label}</Link>
      </div>
    </section>
  );
}
