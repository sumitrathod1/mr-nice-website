import { TAXI_ENABLED } from "./site";

export type TripSlug = "goa-sightseeing" | "dudhsagar-trip" | "outstation-taxi";

export type Trip = {
  slug: TripSlug;
  /** Short name used in the menu and footer. */
  title: string;
  /** false = page returns 404 and is left out of the sitemap, menu and footer. */
  enabled: boolean;
};

/**
 * Taxi trip pages under /taxi-service-goa/<slug>/.
 * All three are [UNCONFIRMED] by the owner, so they are switched off.
 * Set enabled: true once the owner confirms the trip is offered.
 */
export const TRIPS: Trip[] = [
  { slug: "goa-sightseeing", title: "Goa sightseeing", enabled: false }, // [UNCONFIRMED]
  { slug: "dudhsagar-trip", title: "Dudhsagar trip", enabled: false }, // [UNCONFIRMED]
  { slug: "outstation-taxi", title: "Outstation taxi", enabled: false }, // [UNCONFIRMED]
];

export function tripPath(slug: TripSlug): string {
  return `/taxi-service-goa/${slug}/`;
}

export function isTripEnabled(slug: TripSlug): boolean {
  return TAXI_ENABLED && TRIPS.some((t) => t.slug === slug && t.enabled);
}

/** Trips to show in navigation and the sitemap. */
export function enabledTrips(): Trip[] {
  return TRIPS.filter((t) => isTripEnabled(t.slug));
}
