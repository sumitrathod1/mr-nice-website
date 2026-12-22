import { TAXI_ENABLED } from "./site";

export type SiteRoute = {
  path: string;
  /** Set true for pages that belong to the taxi service. */
  taxi?: boolean;
  /** Set false for stub pages that should not be indexed yet. */
  ready: boolean;
  changeFrequency?: "daily" | "weekly" | "monthly" | "yearly";
  priority?: number;
};

/**
 * Every public page. The sitemap is built from this list.
 * Taxi pages are dropped automatically when TAXI_ENABLED is false.
 * Stub pages (ready: false) are noindex and stay out of the sitemap
 * until their real content is written.
 */
export const ROUTES: SiteRoute[] = [
  { path: "/", ready: true, changeFrequency: "weekly", priority: 1 },
  { path: "/contact/", ready: false },
  { path: "/privacy-policy/", ready: false },
  { path: "/terms/", ready: false },
  { path: "/cancellation-refund-policy/", ready: false },
];

export function sitemapRoutes(): SiteRoute[] {
  return ROUTES.filter((r) => r.ready && (TAXI_ENABLED || !r.taxi));
}
