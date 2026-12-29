import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { VehicleList } from "@/components/VehicleList";
import { PageIntro, Section } from "@/components/PageBlocks";
import { VehicleGrid } from "@/components/VehicleCard";
import { TAXI_ENABLED } from "@/config/site";
import { vehiclesByType } from "@/data/vehicles";
import { pageMetadata } from "@/lib/seo";

const PATH = "/fleet/";

export const metadata = pageMetadata({
  title: TAXI_ENABLED ? "Our Fleet: Cars, Bikes, Scooters and Taxis" : "Our Fleet: Self-Drive Cars, Bikes and Scooters",
  description: TAXI_ENABLED
    ? "See every vehicle type we offer in Nerul, Goa: self-drive cars, bikes and scooters, plus Sedan, Ertiga and Innova taxis with a driver."
    : "See every vehicle type we offer in Nerul, Goa: self-drive cars, bikes and scooters for rent.",
  path: PATH,
});

const GROUPS = [
  { id: "cars", title: "Self-drive cars", type: "car" as const, href: "/self-drive-car-rental-goa/", link: "Self-drive car rental" },
  { id: "bikes", title: "Bikes and scooters", type: "bike" as const, href: "/bike-rental-goa/", link: "Bike and scooter rental" },
  ...(TAXI_ENABLED ? [{ id: "taxis", title: "Taxi", type: "taxi" as const, href: "/taxi-service-goa/", link: "Taxi service" }] : []),
];

export default function FleetPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Fleet", path: PATH }]} />
      <PageIntro title="Our fleet">
        <p>All our vehicle types on one page. Use the button on any vehicle to ask about it on WhatsApp.</p>
      </PageIntro>
      {GROUPS.map((g, i) => (
        <Section key={g.id} id={g.id} title={g.title}>
          {g.type === "car" || g.type === "bike" ? (
            // "Book" opens the car or bike page with that vehicle selected in the booking form.
            <VehicleList
              type={g.type}
              listId={`fleet-${g.id}`}
              bookHref={(id) => `${g.href}?vehicle=${id}#book`}
              priorityFirstImage={i === 0}
            />
          ) : (
            <VehicleGrid vehicles={vehiclesByType(g.type)} priorityFirstImage={i === 0} />
          )}
          <p className="mt-4">
            <Link href={g.href} className="font-semibold text-navy underline">
              {g.link}
            </Link>
          </p>
        </Section>
      ))}
    </>
  );
}
