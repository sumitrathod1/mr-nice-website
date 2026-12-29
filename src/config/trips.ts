import { TAXI_ENABLED } from "./site";

export type TripSlug = "north-goa-tour" | "south-goa-tour" | "dudhsagar-trip" | "outstation-taxi";

export type Trip = {
  slug: TripSlug;
  /** Short name used in the menu and footer. */
  title: string;
  /** One line for the card on the taxi hub. */
  summary: string;
  /** false = page returns 404 and is left out of the sitemap, menu and footer. */
  enabled: boolean;
};

/**
 * Taxi trip pages under /taxi-service-goa/<slug>/.
 * The North and South Goa sightseeing tours are confirmed by the owner and on.
 * Dudhsagar and outstation are [UNCONFIRMED], so they stay off until the owner confirms them.
 * The old /taxi-service-goa/goa-sightseeing/ URL redirects (301) to the North Goa tour (next.config.ts).
 */
export const TRIPS: Trip[] = [
  {
    slug: "north-goa-tour",
    title: "North Goa tour",
    summary: "Fort Aguada, Calangute, Baga, Anjuna, Chapora and Vagator in one day with a driver.",
    enabled: true,
  },
  {
    slug: "south-goa-tour",
    title: "South Goa tour",
    summary: "Old Goa churches, Mangueshi Temple, a spice plantation, Panjim, Dona Paula and Miramar.",
    enabled: true,
  },
  { slug: "dudhsagar-trip", title: "Dudhsagar trip", summary: "Trip details and booking.", enabled: false }, // [UNCONFIRMED]
  { slug: "outstation-taxi", title: "Outstation taxi", summary: "Trip details and booking.", enabled: false }, // [UNCONFIRMED]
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
