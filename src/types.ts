export type PublicPage = "home" | "services" | "properties" | "about";

/** A property as served by GET /api/properties (see server/properties.ts). */
export type Property = {
  id: string;
  title: string;
  /** HDB, Condominium, Landed… */
  type: string;
  /** Staging, Makeover, Rental Preparation… */
  service: string;
  /** Neighbourhood, e.g. "Bukit Merah". */
  area: string;
  objective?: string;
  workCompleted?: string;
  timeline?: string;
  outcome?: string;
};
