"use client";

import Link from "next/link";
import { Instagram, Linkedin, MessageCircle, Music2 } from "lucide-react";
import { CookieSettingsButton } from "@/components/cookie-banner";
import { ThemeToggle } from "@/components/theme-toggle";
import { useLocale } from "@/components/locale-provider";
import { socialLinks, werkfolioUrls } from "@/lib/site-content";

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

const headingClass = "mb-3 text-lg font-semibold tracking-tight text-white";
const linkClass = "transition hover:text-white hover:underline underline-offset-4";

export function SiteFooter() {
  const { t, locale } = useLocale();
  const headings = footerHeadings[locale];

  return (
    <footer className="bg-[#080c18] py-14 text-white/80">
      <div className="home-width grid gap-10 text-sm lg:grid-cols-[1fr_2fr]">
        <div>
          <p className="text-2xl font-semibold tracking-[-0.045em] text-white xl:text-3xl">
            Leon Pllana IT-Solutions
          </p>
          <p className="mt-2 text-lg">{t.footerClaim}</p>
          <div className="-ml-2.5 mt-7 flex flex-wrap gap-2" role="group" aria-label={headings.social}>
            {socials.map(([label, href, Icon]) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="inline-flex size-11 items-center justify-center text-white transition-colors hover:text-[#99aaff]"
              >
                <Icon className="size-6" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        <div className="grid gap-8 sm:grid-cols-[1.35fr_1fr_1fr]">
          <nav aria-label={t.navigation.footer}>
            <p className={headingClass}>{headings.topics}</p>
            <div className="flex flex-col items-start gap-2">
              {pageLabels[locale].map(([label, href]) => (
                <Link key={href} href={href} prefetch={false} className={linkClass}>{label}</Link>
              ))}
              <Link href="/produkte" prefetch={false} className={linkClass}>{t.products}</Link>
              <a href={werkfolioUrls[locale]} className={linkClass}>Werkfolio</a>
              <Link href="/website-check" prefetch={false} className={linkClass}>{t.websiteCheck.footer}</Link>
            </div>
          </nav>
          <nav aria-label={headings.legal}>
            <p className={headingClass}>{headings.legal}</p>
            <div className="flex flex-col items-start gap-2">
              <Link href="/impressum" prefetch={false} className={linkClass}>{t.legal.imprint}</Link>
              <Link href="/datenschutz" prefetch={false} className={linkClass}>{t.legal.privacy}</Link>
              <Link href="/agb" prefetch={false} className={linkClass}>{t.legal.terms}</Link>
              <Link href="/cookie-richtlinie" prefetch={false} className={linkClass}>{t.legal.cookies}</Link>
            </div>
          </nav>
          <div className="isolate flex flex-col items-start">
            <p className={headingClass}>{headings.settings}</p>
            <div className="[--foreground:0_0%_100%] hover:underline underline-offset-4">
              <CookieSettingsButton />
            </div>
            <div className="mt-5">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
      <div className="home-width mt-10 border-t border-white/15 pt-6 text-xs">
        © {new Date().getFullYear()} Leon Pllana IT-Solutions
      </div>
    </footer>
  );
}
