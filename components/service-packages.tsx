"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import { DisclosureIcon } from "@/components/home/icons";
import { PageHero, PageShell, SectionLabel } from "@/components/interior";
import { useLocale } from "@/components/locale-provider";
import { useOfferSelection } from "@/components/offer-selection-provider";
import { ServicePricePreview } from "@/components/services/service-price-preview";
import { ServiceContact } from "@/components/services/service-contact";
import { portfolioCopy } from "@/lib/service-packages";
import { projectCopy } from "@/lib/project-offers";
import { additionalHourlyRate, formatEuro, projectOffers, servicePackages } from "@/lib/services/pricing";
import { selectionCopy, type OfferMode } from "@/lib/offer-selection-copy";
import type { OfferId } from "@/lib/offer-validation";
import { serviceLinks } from "@/lib/services/catalog";
import { servicesUiCopy } from "@/lib/services/ui-copy";
import type { ServicePackageId } from "@/lib/services/types";
import "./forms.css";
import "./services/services.css";

const careGroups = {
  web: ["web-care", "website-setup"],
  workplace: ["workplace-care", "workplace-setup"],
  cloud: ["cloud-care"],
} as const satisfies Record<(typeof servicePackages)[number]["id"], readonly OfferId[]>;

function ServiceDetailLink({ packageId }: { packageId: ServicePackageId }) {
  const { locale } = useLocale();
  const service = serviceLinks.find((item) => item.packageId === packageId)!;
  const label = servicesUiCopy[locale].details;
  return (
    <Link href={service.href} prefetch={false} className="home-more" aria-label={`${service.name}: ${label}`}>
      {label}
    </Link>
  );
}

function Features({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-4 list-disc space-y-3 pl-5">
      {items.map((feature) => (
        <li key={feature} className="leading-6">
          {feature}
        </li>
      ))}
    </ul>
  );
}

function SelectOffer({ name, group, selection }: { name: string; group: readonly OfferId[]; selection: readonly OfferId[] }) {
  const { locale } = useLocale();
  const { selectedOffers, replaceGroup, sending } = useOfferSelection();
  const choice = selectionCopy[locale];
  const inRequest = group.some((id) => selectedOffers.includes(id));
  const label = inRequest ? choice.update : choice.select;
  const matchesRequest = group.every((id) => selectedOffers.includes(id) === selection.includes(id));

  function select() {
    replaceGroup(group, selection);
    requestAnimationFrame(() => {
      const form = document.getElementById("angebotsanfrage");
      form?.focus({ preventScroll: true });
      form?.scrollIntoView({ block: "start" });
    });
  }

  return (
    <div className="offer-submit">
      <button type="button" className="home-action form-action" disabled={sending} onClick={select} aria-label={`${name}: ${label}`}>
        {label}
      </button>
      {matchesRequest && <p><Check aria-hidden="true" />{choice.selected}</p>}
    </div>
  );
}

function CareCard({ service, showDetailLink }: { service: (typeof servicePackages)[number]; showDetailLink: boolean }) {
  const { locale } = useLocale();
  const { selectedOffers, sending } = useOfferSelection();
  const copy = portfolioCopy[locale];
  const choice = selectionCopy[locale];
  const item = copy.packages[service.id];
  const projectId = service.id === "web" ? "website" : service.id === "workplace" ? "microsoft365" : null;
  const project = projectId ? projectCopy[locale].offers[projectId] : null;
  const setupPrice = projectId ? projectOffers.find((offer) => offer.id === projectId)!.fixedPrice : null;
  const group = careGroups[service.id];
  const careId = group[0];
  const setupId = group.length > 1 ? group[1] : null;
  const [mode, setMode] = useState<OfferMode>(() => setupId && selectedOffers.includes(setupId) ? selectedOffers.includes(careId) ? "bundle" : "setup" : "care");
  const nextSelection = setupId ? mode === "bundle" ? group : [mode === "setup" ? setupId : careId] : group;
  const hasCare = !setupId || mode !== "setup";
  const hasSetup = !!setupId && mode !== "care";
  const modes: { value: OfferMode; label: string }[] = [
    { value: "care", label: choice.careOnly },
    { value: "bundle", label: service.id === "web" ? choice.websiteBundle : choice.workplaceBundle },
    { value: "setup", label: service.id === "web" ? choice.websiteOnly : choice.workplaceOnly },
  ];

  return (
    <article id={`offer-${service.id}`} aria-labelledby={`package-${service.id}`} className="offer-entry offer-config service-columns">
      <div>
        <SectionLabel>{item.audience}</SectionLabel>
        <h3 id={`package-${service.id}`}>{service.name}</h3>
        <p className="page-copy">{!hasCare && project ? project.outcome : item.outcome}</p>
      </div>

      <div className="offer-panel">
        {project && (
          <fieldset disabled={sending}>
            <legend className="mb-4 text-xl font-medium">{choice.configure}</legend>
            {modes.map((option) => (
              <label key={option.value}>
                <input type="radio" name={`mode-${service.id}`} value={option.value} checked={mode === option.value} onChange={() => setMode(option.value)} />
                {option.label}
              </label>
            ))}
          </fieldset>
        )}

        <div aria-live="polite" aria-atomic="true">
          <div className="offer-price">
            {hasSetup && setupPrice !== null && (
              <div>
                <p>{choice.once}</p>
                <strong>{formatEuro(locale, setupPrice)}</strong>
              </div>
            )}
            {hasCare ? (
              <div>
                <p>{copy.careTitle}</p>
                <strong><small>{copy.from}</small> {formatEuro(locale, service.monthlyPrice)} <small>{copy.monthly}</small></strong>
              </div>
            ) : <p>{choice.noMonthly}</p>}
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{copy.net}</p>
        </div>
        <SelectOffer name={service.name} group={group} selection={nextSelection} />
      </div>

      <div className="offer-inclusions">
        {hasCare && (
          <>
            <h4 className="font-semibold">{copy.includedLabel}</h4>
            <Features items={item.features} />
            <p className="mt-6 font-semibold">{copy.scopeLabel}</p>
            <p className="mt-2 leading-7 text-muted-foreground">{item.scope}</p>
            <details>
              <summary>{copy.details}<DisclosureIcon /></summary>
              <p className="mt-4 font-medium">{copy.separately}</p>
              <p className="mt-2 leading-7 text-muted-foreground">{item.exclusions}</p>
            </details>
          </>
        )}

        {hasSetup && project && (
          <details open={!hasCare}>
            <summary>{choice.setupDetails}<DisclosureIcon /></summary>
            <h4 className="mt-3 font-semibold">{project.title}</h4>
            {hasCare && <p className="mt-2 leading-7 text-muted-foreground">{project.outcome}</p>}
            <Features items={project.features} />
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{project.scope}</p>
          </details>
        )}
        {showDetailLink && <ServiceDetailLink packageId={service.id} />}
      </div>
    </article>
  );
}

function IndividualCard({ showDetailLink }: { showDetailLink: boolean }) {
  const { locale } = useLocale();
  const choice = selectionCopy[locale];
  return (
    <article id="offer-individual" aria-labelledby="package-individual" className="offer-entry service-columns">
      <div>
        <SectionLabel>{choice.individualAudience}</SectionLabel>
        <h3 id="package-individual">Individual Care</h3>
        <p className="page-copy">{choice.individualOutcome}</p>
        <Features items={choice.individualFeatures} />
        {showDetailLink && <ServiceDetailLink packageId="individual" />}
      </div>
      <div className="offer-panel">
        <div className="offer-price"><strong>{projectCopy[locale].onRequest}</strong></div>
        <p className="page-copy">{choice.individualScope}</p>
        <SelectOffer name="Individual Care" group={["individual-care"]} selection={["individual-care"]} />
      </div>
    </article>
  );
}

export function ServicePackageCard({ packageId, showDetailLink = true }: { packageId: ServicePackageId; showDetailLink?: boolean }) {
  const { selectedOffers } = useOfferSelection();
  if (packageId === "individual") return <IndividualCard showDetailLink={showDetailLink} />;
  const service = servicePackages.find((item) => item.id === packageId)!;
  const selectionKey = selectedOffers.filter((id) => (careGroups[packageId] as readonly OfferId[]).includes(id)).join(",");
  return <CareCard key={`${packageId}:${selectionKey}`} service={service} showDetailLink={showDetailLink} />;
}

export function ServiceTerms() {
  const { locale } = useLocale();
  const copy = portfolioCopy[locale];
  return <>
      <div className="mt-10 grid gap-8 border-b border-border pb-10 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <h3 className="text-xl font-semibold">{copy.budgetTitle}</h3>
          <p className="mt-3 leading-7 text-muted-foreground">{copy.budgetText}</p>
        </div>
        <div>
          <h3 className="text-xl font-semibold">{copy.additionalTitle}</h3>
          <p className="mt-3 leading-7 text-muted-foreground">{copy.additionalText}</p>
          <p className="mt-3 text-sm text-muted-foreground">{additionalHourlyRate} {copy.hourly}</p>
        </div>
      </div>
      <h3 className="mt-10 text-2xl font-semibold">{copy.conditionsTitle}</h3>
      <div className="mt-6 grid gap-x-10 gap-y-7 md:grid-cols-2">
        {copy.conditions.map((condition) => (
          <div key={condition.title}>
            <h4 className="font-semibold">{condition.title}</h4>
            <p className="mt-2 leading-7 text-muted-foreground">{condition.text}</p>
          </div>
        ))}
      </div>
  </>;
}

export function ServicePackages() {
  const { locale } = useLocale();
  const copy = portfolioCopy[locale];
  const ui = servicesUiCopy[locale];

  return (
    <PageShell>
      <PageHero
        title={ui.packageTitle}
        accent={ui.packageAccent}
        description={ui.packageIntro}
        art="rings"
        actions={
          <>
            <a className="home-action" href="#pakete">{ui.compare}</a>
            <Link href="/leistungen" prefetch={false} className="home-action home-outline">{ui.overview}</Link>
          </>
        }
      />
      <section id="pakete" className="home-width page-section">
        <h2 className="page-title">{copy.title}</h2>
        <p className="page-copy max-w-3xl">{copy.intro}</p>
        <p className="mt-5 font-medium">{selectionCopy[locale].requestNote}</p>
        <nav className="offer-index" aria-label={ui.compare}>
          {serviceLinks.map(({ slug, packageId, name }) => (
            <a key={slug} href={`#offer-${packageId}`}>
              <ChevronRight size={20} aria-hidden="true" />
              <span className="offer-name">{name}</span>
              <ServicePricePreview packageId={packageId} compact />
            </a>
          ))}
        </nav>
        <p className="mt-4 text-sm text-muted-foreground">{ui.net}</p>
        {serviceLinks.map((service) => <ServicePackageCard key={service.slug} packageId={service.packageId} />)}
        <details className="offer-terms">
          <summary>{copy.termsSummary}<DisclosureIcon /></summary>
          <ServiceTerms />
        </details>
      </section>
      <ServiceContact title={ui.contact} text={ui.overviewHelpText} />
    </PageShell>
  );
}
