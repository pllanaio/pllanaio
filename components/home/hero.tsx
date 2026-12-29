"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, CodeXml, ShieldCheck } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { Mark } from "@/components/brand";
import { homeCopy } from "./copy";

const topics = ["beratung", "sicherheit", "software"];

export function GlassStack({ index = 0, eager = false }: {index?: number; eager?: boolean}) {
  const Symbol = [Mark, ShieldCheck, CodeXml][index];
  return (
    <div aria-hidden="true" className="glass-stack" data-layer={index}>
      {[0, 1, 2].map((layer) => (
        <div className="plate" key={layer}>
          <picture>
            <source media="(max-width: 640px)" srcSet="/home/glass-700.avif" />
            <Image alt="" src="/home/glass-1280.avif" width={1280} height={720} unoptimized
              fetchPriority={eager ? "high" : "auto"} loading={eager ? "eager" : "lazy"} />
          </picture>
          {layer === 0 && <div className="chip-mark"><span key={index}><Symbol /></span></div>}
        </div>
      ))}
    </div>
  );
}

export function Hero() {
  const { locale, t } = useLocale();
  const copy = homeCopy[locale];
  const [index, setIndex] = useState(0);
  const [, first, second, description] = copy.slides[index];

  useEffect(() => {
    function readTopic() {
      const topic = new URLSearchParams(location.search).get("thema");
      setIndex(Math.max(0, topics.indexOf(topic ?? "")));
    }
    readTopic();
    window.addEventListener("popstate", readTopic);
    return () => window.removeEventListener("popstate", readTopic);
  }, []);

  function selectTopic(position: number) {
    if (position === index) return;
    setIndex(position);
    const url = new URL(location.href);
    if (position === 0) url.searchParams.delete("thema");
    else url.searchParams.set("thema", topics[position]);
    window.history.replaceState(null, "", url);
  }

  return (
    <section className="home-hero" data-scene="hero" aria-labelledby="hero-title">
      <div className="home-width hero-inner">
        <div className="hero-message">
          <div aria-live="polite" aria-atomic="true" id="topic">
            <div key={index} className="hero-slide" data-topic={index}>
              <h1 id="hero-title">{first} <span>{second}</span></h1>
              <p className="hero-description">{description}</p>
            </div>
          </div>
          <div className="hero-actions">
            <a className="home-action" href="#kontakt">{copy.primary}</a>
            <Link className="home-action home-outline" href="/leistungen" prefetch={false}>
              {t.nav[0]}
            </Link>
          </div>
        </div>
        <div className="hero-sculpture" aria-hidden="true">
          <GlassStack index={index} eager />
        </div>
        <div className="hero-controls">
          <div className="hero-switch" role="group" aria-label={t.nav[0]}>
            {copy.slides.map(([title], position) => (
              <button key={title} type="button" aria-pressed={index === position} aria-controls="topic" onClick={() => selectTopic(position)}>
                {title}
              </button>
            ))}
          </div>
          <a href="#referenzen" className="hero-scroll" aria-label={copy.clients}>
            <ArrowDown aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
