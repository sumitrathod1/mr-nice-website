import { notFound } from "next/navigation";
import { AIRPORT_PAGE_ENABLED, TAXI_ENABLED } from "@/config/site";
import { isTripEnabled, type TripSlug } from "@/config/trips";

/**
 * Call at the top of every taxi page. Returns a 404 when the taxi service is off.
 * Also mark the route with `taxi: true` in src/config/routes.ts.
 */
export function requireTaxi(): void {
  if (!TAXI_ENABLED) notFound();
}

/** For trip pages: 404 when taxi is off or the trip is disabled in src/config/trips.ts. */
export function requireTrip(slug: TripSlug): void {
  if (!isTripEnabled(slug)) notFound();
}

/** The airport page needs taxi, or confirmed self-drive airport delivery. */
export function requireAirportPage(): void {
  if (!AIRPORT_PAGE_ENABLED) notFound();
}
