import { TripPage } from "@/components/TaxiTemplates";
import { tripPath } from "@/config/trips";
import { TRIP_PAGES } from "@/data/trip-pages";
import { pageMetadata } from "@/lib/seo";
import { requireTrip } from "@/lib/taxi";

const c = TRIP_PAGES["goa-sightseeing"];

export const metadata = pageMetadata({ title: c.metaTitle, description: c.metaDescription, path: tripPath(c.slug) });

/** 404 unless taxi is on and this trip is enabled in src/config/trips.ts. */
export default function GoaSightseeingPage() {
  requireTrip(c.slug);
  return <TripPage content={c} />;
}
