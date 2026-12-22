import { TaxiVehiclePage } from "@/components/TaxiTemplates";
import { TAXI_PAGES } from "@/data/taxi-pages";
import { pageMetadata } from "@/lib/seo";
import { requireTaxi } from "@/lib/taxi";

const c = TAXI_PAGES.innova;

export const metadata = pageMetadata({ title: c.metaTitle, description: c.metaDescription, path: "/taxi-service-goa/innova/" });

export default function InnovaTaxiPage() {
  requireTaxi();
  return <TaxiVehiclePage slug="innova" />;
}
