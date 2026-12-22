import { notFound } from "next/navigation";
import { TAXI_ENABLED } from "@/config/site";

/**
 * Call at the top of every taxi page (Phase 3+):
 *   export default function TaxiPage() { requireTaxi(); ... }
 * Returns a 404 when the taxi service is switched off.
 * Also mark the route with `taxi: true` in src/config/routes.ts.
 */
export function requireTaxi(): void {
  if (!TAXI_ENABLED) notFound();
}
