import { TaxiVehiclePage } from "@/components/TaxiTemplates";
import { TAXI_PAGES } from "@/data/taxi-pages";
import { pageMetadata } from "@/lib/seo";
import { requireTaxi } from "@/lib/taxi";

const c = TAXI_PAGES.sedan;

export const metadata = pageMetadata({ title: c.metaTitle, description: c.metaDescription, path: "/taxi-service-goa/sedan/" });

export default function SedanTaxiPage() {
  requireTaxi();
  return <TaxiVehiclePage slug="sedan" />;
}
