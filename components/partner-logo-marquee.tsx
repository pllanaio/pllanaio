import Image from "next/image";
import { PartnerSwipeHint } from "@/components/partner-swipe-hint";
import { partnerCompanies, type PartnerCompany } from "@/lib/site-content";

function PartnerItem({ partner, duplicate = false }: { partner: PartnerCompany; duplicate?: boolean }) {
  const logoWidth = partner.width ?? 280;
  const logoHeight = partner.height ?? 80;
  const offsetY = partner.offsetY ?? 0;

  const content = (
    <>
      {partner.logo ? (
        <Image
          src={partner.logo}
          alt={partner.name}
          width={logoWidth}
          height={logoHeight}
          className="w-auto object-contain opacity-85 transition duration-500 group-hover:scale-[1.04] group-hover:opacity-100"
          style={{
            maxHeight: logoHeight,
            transform: `translateY(${offsetY}px)`,
          }}
          loading="lazy"
          sizes="(max-width: 768px) 240px, 280px"
        />
      ) : (
        <span className="text-xl font-semibold tracking-[-0.04em] text-foreground/70 transition group-hover:text-foreground">
          {partner.name}
        </span>
      )}
      {partner.credit && <small className="mt-1 text-xs text-muted-foreground">{partner.credit}</small>}
    </>
  );

  const className =
    "group flex h-32 min-w-72 scroll-mb-28 snap-center flex-col items-center justify-center px-8 transition sm:min-w-80 sm:px-10";

  if (partner.url) {
    return (
      <a
        href={partner.url}
        aria-hidden={duplicate || undefined}
        tabIndex={duplicate ? -1 : undefined}
        target="_blank"
        rel="noreferrer"
        className={className}
        aria-label={`${partner.name} Website öffnen`}
      >
        {content}
      </a>
    );
  }

  return <div className={className}>{content}</div>;
}

export function PartnerLogoMarquee() {
  return (
    <div className="partner-strip relative overflow-clip border-y border-border/70 bg-background py-10">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-background via-background/90 to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-background via-background/90 to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div>
        <div
          className="no-scrollbar flex snap-x snap-mandatory gap-8 overflow-x-auto px-8 md:hidden"
          aria-label="Kundenlogos horizontal scrollen"
        >
          {partnerCompanies.map((partner) => (
            <PartnerItem key={partner.name} partner={partner} />
          ))}
        </div>

        <PartnerSwipeHint />
      </div>

      <div className="marquee-track hidden md:flex">
        {partnerCompanies.map((partner) => (
          <PartnerItem key={partner.name} partner={partner} />
        ))}
        {/* The second pass makes the loop seamless without repeating tab stops. */}
        {partnerCompanies.map((partner) => (
          <PartnerItem key={`copy-${partner.name}`} partner={partner} duplicate />
        ))}
      </div>
    </div>
  );
}
