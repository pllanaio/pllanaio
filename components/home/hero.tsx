"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { homeCopy } from "./copy";
import { NorthEast, Scan } from "./icons";

export function GlassStack() {
  return (
    <div aria-hidden="true" className="glass-stack">
      {[0, 1, 2].map((index) => <Image key={index} alt="" src="/home/layer.avif" width={1200} height={600} unoptimized />)}
    </div>
  );
}

function Sculpture({ index }: { index: number }) {
  if (index === 2) return <GlassStack />;
  if (index === 1) return <Image alt="" src="/home/orb.avif" width={896} height={896} unoptimized loading="eager" />;
  return (
    <picture>
      <source media="(max-width: 480px)" srcSet="/home/loop-mobile.avif" />
      <source media="(max-width: 640px)" srcSet="/home/loop-small.avif" />
      <Image alt="" src="/home/loop.avif" width={1060} height={1060} unoptimized fetchPriority="high" decoding="sync" loading="eager" />
    </picture>
  );
}

export function Hero() {
  const { locale, t } = useLocale();
  const copy = homeCopy[locale];
  const [index, setIndex] = useState(0);
  const [kicker, first, second, description] = copy.slides[index];
  const count = copy.slides.length;

  function changeSlide(direction: number) {
    setIndex((current) => (current + direction + count) % count);
  }

  return (
    <section className="home-hero" data-scene="hero" aria-labelledby="hero-title">
      <div className="home-width hero-inner">
        <div className="hero-message">
          <div aria-live="polite" aria-atomic="true">
            <div key={index} className="hero-slide">
              <p className="home-label">{kicker}</p>
              <h1 id="hero-title" className={locale === "sq" && index === 1 ? "hero-long" : undefined}>
                {first} <span>{second}</span>
              </h1>
              <p className="hero-description">{description}</p>
            </div>
          </div>
          <div className="hero-actions">
            <a className="home-action" href="#kontakt">{copy.primary}<NorthEast /></a>
            <Link className="home-action home-outline" href="/website-check" prefetch={false}>
              <Scan /><span>{t.websiteCheck.hero}</span>
            </Link>
          </div>
        </div>
        <div className="hero-sculpture" aria-hidden="true">
          <div key={index} className="hero-object">
            <Sculpture index={index} />
          </div>
        </div>
        <div className="hero-controls">
          <a href="#referenzen" className="hero-scroll">
            <span aria-hidden="true" />{copy.scroll}
          </a>
          <div className="hero-switch">
            <span aria-hidden="true">0{index + 1}</span>
            <span className="hero-meter" aria-hidden="true">
              <span style={{ transform: `translateX(${index * 100}%)` }} />
            </span>
            <span aria-hidden="true">0{count}</span>
            <button type="button" aria-label={copy.previous} onClick={() => changeSlide(-1)}><ArrowLeft /></button>
            <button type="button" aria-label={copy.next} onClick={() => changeSlide(1)}><ArrowRight /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
