export const offerIds = [
  "web-care",
  "website-setup",
  "workplace-care",
  "workplace-setup",
  "cloud-care",
  "individual-care",
] as const;

export type OfferId = (typeof offerIds)[number];

/** Treat IDs as the only client-supplied offer data. Prices come from the server catalogue. */
export function parseOfferSelection(value: unknown): OfferId[] | null {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.length > 32) return null;
  if (!value.every((id) => typeof id === "string" && offerIds.includes(id as OfferId))) return null;

  // Canonical ordering also removes duplicates, so a package is never charged twice.
  return offerIds.filter((id) => value.includes(id));
}

/** An individual request needs a brief description. A priced selection can stand on its own. */
export function isOfferMessageValid(message: string, ids: readonly OfferId[]) {
  const length = message.trim().length;
  if (length > 2000) return false;
  if (length >= 10) return true;
  return length === 0 && ids.length > 0 && !ids.includes("individual-care");
}
