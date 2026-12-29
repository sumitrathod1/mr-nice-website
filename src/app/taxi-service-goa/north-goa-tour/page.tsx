import { TourPage } from "@/components/TaxiTemplates";
import { tripPath } from "@/config/trips";
import { TOUR_PAGES } from "@/data/tour-pages";
import { pageMetadata } from "@/lib/seo";
import { requireTrip } from "@/lib/taxi";

const c = TOUR_PAGES["north-goa-tour"];

export const metadata = pageMetadata({ title: c.metaTitle, description: c.metaDescription, path: tripPath(c.slug) });

/** 404 unless taxi is on and this tour is enabled in src/config/trips.ts. */
export default function NorthGoaTourPage() {
  requireTrip(c.slug);
  return <TourPage content={c} />;
}
