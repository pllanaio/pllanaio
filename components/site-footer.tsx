"use client";

import Link from "next/link";
import { Instagram, Linkedin, MessageCircle, Music2 } from "lucide-react";
import { CookieSettingsButton } from "@/components/cookie-banner";
import { ThemeToggle } from "@/components/theme-toggle";
import { useLocale } from "@/components/locale-provider";
import { socialLinks } from "@/lib/site-content";

const footerHeadings = {
  de: { settings: "Einstellungen", topics: "Themen", legal: "Rechtliches", social: "Direkt Kontakt aufnehmen" },
  en: { settings: "Preferences", topics: "Topics", legal: "Legal", social: "Get in touch directly" },
  sq: { settings: "Cilësimet", topics: "Tema", legal: "Ligjore", social: "Kontakto direkt" },
} as const;

const pageLabels = {
  de: [
    ["Leistungen", "/leistungen"],
    ["Pakete", "/pakete"],
    ["Strategische Digitalisierung", "/strategische-digitalisierung"],
    ["Kompetenzen", "/kompetenzen"],
    ["Referenzen", "/referenzen"],
    ["IT-Risiken", "/it-risiken"],
    ["Über uns", "/ueber-uns"],
    ["FAQ", "/faq"],
  ],
  en: [
    ["Services", "/leistungen"],
    ["Packages", "/pakete"],
    ["Strategic digitalisation", "/strategische-digitalisierung"],
    ["Capabilities", "/kompetenzen"],
    ["References", "/referenzen"],
    ["IT risks", "/it-risiken"],
    ["About", "/ueber-uns"],
    ["FAQ", "/faq"],
  ],
  sq: [
    ["Shërbimet", "/leistungen"],
    ["Paketat", "/pakete"],
    ["Digjitalizim strategjik", "/strategische-digitalisierung"],
    ["Kompetencat", "/kompetenzen"],
    ["Referencat", "/referenzen"],
    ["Rreziqet IT", "/it-risiken"],
    ["Rreth nesh", "/ueber-uns"],
    ["FAQ", "/faq"],
  ],
} as const;

const socials = [
  ["LinkedIn", socialLinks.linkedin, Linkedin],
  ["WhatsApp", socialLinks.whatsapp, MessageCircle],
  ["Instagram", socialLinks.instagram, Instagram],
  ["TikTok", socialLinks.tiktok, Music2],
] as const;

export function SiteFooter({ home = false }: { home?: boolean }) {
  const { t, locale } = useLocale();
  const headings = footerHeadings[locale];
  const headingClass = home ? "mb-3 text-lg font-semibold tracking-tight text-white" : "mb-3 font-medium text-foreground";
  const navClass = home ? "flex flex-col items-start gap-2" : "flex flex-wrap gap-x-4 gap-y-3";
  const linkClass = home ? "transition hover:text-white hover:underline underline-offset-4" : "transition hover:text-foreground";
  const width = home ? "w-[89%] max-w-[1480px]" : "max-w-7xl";

  return (
    <footer className={home ? "bg-[#080c18] py-14 text-white/80" : "border-t border-border px-6 py-12 text-muted-foreground"}>
      <div className={`mx-auto grid gap-10 text-sm ${width} ${home ? "lg:grid-cols-[1fr_2fr]" : "lg:grid-cols-[1fr_1.5fr]"}`}>
        <div>
          <p className={home ? "text-2xl font-semibold tracking-[-0.045em] text-white xl:text-3xl" : "font-medium text-foreground"}>
            Leon Pllana IT-Solutions
          </p>
          <p className={home ? "mt-2 text-lg" : "mt-2"}>{t.footerClaim}</p>
          {!home && (
            <Link href="/website-check" className="mt-5 inline-flex font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground">{t.websiteCheck.footer}</Link>
          )}
          <div className="mt-7">
            <p className={home ? "sr-only" : "text-sm font-medium text-foreground"}>{headings.social}</p>
            <div className={home ? "-ml-2.5 flex flex-wrap gap-2" : "mt-3 flex flex-wrap gap-2"}>
              {socials.map(([label, href, Icon]) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className={home
                    ? "inline-flex size-11 items-center justify-center text-white transition-colors hover:text-[#99aaff]"
                    : "inline-flex size-11 items-center justify-center rounded-full border border-border bg-background transition hover:bg-muted hover:text-foreground"}
                >
                  <Icon className={home ? "size-6" : "size-4"} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className={home ? "grid gap-8 sm:grid-cols-[1.35fr_1fr_1fr]" : "grid gap-8 sm:grid-cols-2"}>
          <nav aria-label={t.navigation.footer}>
            <p className={headingClass}>{headings.topics}</p>
            <div className={navClass}>
              {pageLabels[locale].map(([label, href]) => <Link key={href} href={href} className={linkClass}>{label}</Link>)}
              {home && <Link href="/website-check" className={linkClass}>{t.websiteCheck.footer}</Link>}
            </div>
          </nav>
          <nav aria-label={headings.legal}>
            <p className={headingClass}>{headings.legal}</p>
            <div className={navClass}>
              <Link href="/impressum" className={linkClass}>{t.legal.imprint}</Link>
              <Link href="/datenschutz" className={linkClass}>{t.legal.privacy}</Link>
              <Link href="/agb" className={linkClass}>{t.legal.terms}</Link>
              <Link href="/cookie-richtlinie" className={linkClass}>{t.legal.cookies}</Link>
            </div>
          </nav>
          {home && (
            <div className="isolate flex flex-col items-start">
              <p className={headingClass}>{headings.settings}</p>
              <div className="[--foreground:0_0%_100%] hover:underline underline-offset-4">
                <CookieSettingsButton />
              </div>
              <div className="mt-5">
                <ThemeToggle />
              </div>
            </div>
          )}
        </div>
      </div>
      <div className={`mx-auto mt-10 border-t pt-6 text-xs ${width} ${home ? "border-white/15" : "border-border"}`}>
        © {new Date().getFullYear()} Leon Pllana IT-Solutions
      </div>
    </footer>
  );
}
