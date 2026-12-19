import { offerIds, type OfferId } from "./offer-validation";
import { projectOffers } from "./project-offers";
import { servicePackages } from "./service-packages";

export { isOfferMessageValid, offerIds, parseOfferSelection, type OfferId } from "./offer-validation";

export type OfferSummaryItem = {
  id: OfferId;
  name: string;
  once: number | null;
  monthly: number | null;
  onRequest: boolean;
};

const offers: Record<OfferId, OfferSummaryItem> = {
  "web-care": {
    id: "web-care", name: "Web Care", once: null,
    monthly: servicePackages.find((item) => item.id === "web")!.monthlyPrice, onRequest: false,
  },
  "website-setup": {
    id: "website-setup", name: "Website-Erstellung", monthly: null,
    once: projectOffers.find((item) => item.id === "website")!.fixedPrice, onRequest: false,
  },
  "workplace-care": {
    id: "workplace-care", name: "Workplace Care", once: null,
    monthly: servicePackages.find((item) => item.id === "workplace")!.monthlyPrice, onRequest: false,
  },
  "workplace-setup": {
    id: "workplace-setup", name: "Microsoft-365-Einrichtung", monthly: null,
    once: projectOffers.find((item) => item.id === "microsoft365")!.fixedPrice, onRequest: false,
  },
  "cloud-care": {
    id: "cloud-care", name: "Cloud & App Care", once: null,
    monthly: servicePackages.find((item) => item.id === "cloud")!.monthlyPrice, onRequest: false,
  },
  "individual-care": {
    id: "individual-care", name: "Individual Care", once: null, monthly: null, onRequest: true,
  },
};

export function getOfferSummary(ids: readonly OfferId[]) {
  const items = offerIds.filter((id) => ids.includes(id)).map((id) => ({ ...offers[id] }));
  return {
    items,
    oneTimeTotal: items.reduce((total, item) => total + (item.once ?? 0), 0),
    monthlyTotal: items.reduce((total, item) => total + (item.monthly ?? 0), 0),
    hasIndividual: items.some((item) => item.onRequest),
  };
}
