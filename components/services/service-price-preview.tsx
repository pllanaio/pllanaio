"use client";

import { useLocale } from "@/components/locale-provider";
import { servicePackages } from "@/lib/service-packages";
import { projectOffers } from "@/lib/project-offers";
import { servicesUiCopy } from "@/lib/services/ui-copy";
import type { ServicePackageId } from "@/lib/services/types";

export function ServicePricePreview({ packageId, compact }: { packageId: ServicePackageId; compact?: boolean }) {
  const { locale } = useLocale();
  const copy = servicesUiCopy[locale];
  const service = servicePackages.find((item) => item.id === packageId);
  const euro = (value: number) => `${new Intl.NumberFormat(locale).format(value)} €`;
  const price = service ? `${copy.from} ${euro(service.monthlyPrice)} ${copy.monthly}` : copy.onRequest;
  if (compact) return <span className="service-entry-price">{price}</span>;

  const projectId = packageId === "web" ? "website" : packageId === "workplace" ? "microsoft365" : null;
  const setup = projectOffers.find((item) => item.id === projectId);

  return (
    <div className="service-price-preview">
      <p className="text-xl font-medium">{price}</p>
      {setup?.fixedPrice != null && <p className="mt-1 text-sm text-muted-foreground">{copy.setupOptional} <span className="inline-block">{euro(setup.fixedPrice)} {copy.once}</span></p>}
      <p className="mt-1 text-xs leading-5 text-muted-foreground">{copy.net}</p>
    </div>
  );
}
