import { AIRPORT_PAGE_ENABLED, TAXI_ENABLED } from "./site";
import { TRIPS, isTripEnabled, tripPath, type TripSlug } from "./trips";

export type SiteRoute = {
  path: string;
  /** Taxi page: dropped (404, no sitemap, no nav) when TAXI_ENABLED is false. */
  taxi?: boolean;
  /** Trip page: also needs the trip enabled in src/config/trips.ts. */
  trip?: TripSlug;
  /** Extra switch for pages with their own condition. */
  enabled?: boolean;
  changeFrequency?: "daily" | "weekly" | "monthly" | "yearly";
  priority?: number;
};

/** Every public page. The sitemap is built from this list. */
export const ROUTES: SiteRoute[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/self-drive-car-rental-goa/", changeFrequency: "weekly", priority: 0.9 },
  { path: "/bike-rental-goa/", changeFrequency: "weekly", priority: 0.9 },
  { path: "/taxi-service-goa/", taxi: true, changeFrequency: "weekly", priority: 0.9 },
  { path: "/taxi-service-goa/sedan/", taxi: true, priority: 0.8 },
  { path: "/taxi-service-goa/ertiga/", taxi: true, priority: 0.8 },
  { path: "/taxi-service-goa/innova/", taxi: true, priority: 0.8 },
  ...TRIPS.map((t) => ({ path: tripPath(t.slug), taxi: true, trip: t.slug, priority: 0.7 })),
  { path: "/airport-pickup-goa/", enabled: AIRPORT_PAGE_ENABLED, priority: 0.8 },
  { path: "/fleet/", priority: 0.7 },
  { path: "/rental-terms/", changeFrequency: "monthly", priority: 0.6 },
  { path: "/faq/", changeFrequency: "monthly", priority: 0.6 },
  { path: "/about/", changeFrequency: "monthly", priority: 0.5 },
  { path: "/contact/", changeFrequency: "monthly", priority: 0.6 },
  { path: "/privacy-policy/", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms/", changeFrequency: "yearly", priority: 0.3 },
  { path: "/cancellation-refund-policy/", changeFrequency: "yearly", priority: 0.3 },
];

export function isRouteEnabled(r: SiteRoute): boolean {
  if (r.enabled === false) return false;
  if (r.taxi && !TAXI_ENABLED) return false;
  if (r.trip && !isTripEnabled(r.trip)) return false;
  return true;
}

export function sitemapRoutes(): SiteRoute[] {
  return ROUTES.filter(isRouteEnabled);
}
