import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { DisclosureIcon, NorthEast } from "@/components/home/icons";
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
  label: string;
  title: string;
  titleId?: string;
  accent?: string;
  description?: ReactNode;
  art: "stack" | "knot" | "orb" | "helix" | "cube" | "loop" | "rings" | "arch";
  compact?: boolean;
  preload?: boolean;
  actions?: ReactNode;
  children?: ReactNode;
};

export function PageHero({ label, title, titleId, accent, description, art, compact, preload = true, actions, children }: HeroProps) {
  const artwork = `/home/${art}.avif`;
  const small = art === "loop" || art === "orb" ? `/home/${art}-small.avif` : undefined;
  return (
    <section className="page-hero page-dark" data-scene="hero" data-compact={compact || undefined}>
      <link rel="preload" as="image" href="/home/traces.svg" fetchPriority="high" />
      {preload && small && <link rel="preload" as="image" href={small} media="(width <= 840px)" fetchPriority="high" />}
      {preload && <link rel="preload" as="image" href={artwork} media={small ? "(width > 840px)" : undefined} fetchPriority="high" />}
      <div className="home-width">
        <div className="page-message">
          <SectionLabel>{label}</SectionLabel>
          <h1 id={titleId}>
            {title}{accent && <> <span>{accent}</span></>}
          </h1>
          {description && <p className="page-intro">{description}</p>}
          {children}
          {actions && <div className="page-actions">{actions}</div>}
        </div>
        <picture className="page-art">
          {small && <source media="(width <= 840px)" srcSet={small} />}
          <Image
            alt=""
            src={artwork}
            width={456}
            height={456}
            unoptimized
            fetchPriority="high"
            decoding="sync"
            loading="eager"
          />
        </picture>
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
    <section className="page-callout page-dark" data-scene="callout">
      <div className="home-width page-section">
        <div>
          <h2 className="page-title">{title}</h2>
          <p className="page-copy">{text}</p>
        </div>
        <Link prefetch={false} href={href} className="home-action">{label}<NorthEast /></Link>
      </div>
    </section>
  );
}
