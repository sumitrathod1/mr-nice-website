import Link from "next/link";
import { BookingForm } from "@/components/BookingForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactButtonPair, WhatsAppButton } from "@/components/ContactButtons";
import { FAQ } from "@/components/FAQ";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro, RelatedLinks, Section } from "@/components/PageBlocks";
import { VehicleGrid } from "@/components/VehicleCard";
import { AIRPORT_PAGE_ENABLED, BUSINESS } from "@/config/site";
import { enabledTrips, tripPath } from "@/config/trips";
import { TAXI_FAQS } from "@/data/faqs";
import { vehiclesByType } from "@/data/vehicles";
import { taxiServiceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { requireTaxi } from "@/lib/taxi";

const PATH = "/taxi-service-goa/";
const DESCRIPTION =
  "Taxi with a driver from Nerul, Goa: Mopa and Dabolim airport transfers, one-way drops, full days and sightseeing. Sedan, Ertiga or Innova.";

export const metadata = pageMetadata({
  title: "Taxi Service in Goa: Airport, One-Way, Full Day",
  description: DESCRIPTION,
  path: PATH,
});

const TRIP_TYPES = [
  {
    title: "Airport transfers",
    text: "Pickup or drop at Mopa (Manohar International) or Dabolim airport.",
    href: AIRPORT_PAGE_ENABLED ? "/airport-pickup-goa/" : undefined,
  },
  { title: "One-way", text: "A single ride from one place to another, for example from your hotel to a new stay." },
  { title: "Full day", text: "The car and driver stay with you for the day. You decide where to stop." },
  { title: "Sightseeing", text: "A day of visits to beaches, forts and churches, without the stress of driving." },
];

export default function TaxiHubPage() {
  requireTaxi();
  const trips = enabledTrips();
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Taxi service", path: PATH }]} />
      <PageIntro
        title="Taxi service in Goa"
        actions={
          <ContactButtonPair location="TaxiHubIntro" service="taxi" message="Hello, I would like a taxi quote." whatsappLabel="Get a quote on WhatsApp" />
        }
      >
        <p>Need a ride with a driver? We run taxis from Nerul for airport runs, one-way drops, full days and sightseeing.</p>
        <p>Pick a Sedan, an Ertiga or an Innova. We are {BUSINESS.hours.toLowerCase()}.</p>
      </PageIntro>

      <Section id="taxis" title="Choose your taxi" intro="Sedan for couples, Ertiga for families, Innova for larger groups with luggage.">
        <VehicleGrid vehicles={vehiclesByType("taxi")} priorityFirstImage />
      </Section>

      <Section id="trip-types" title="Trip types">
        <ul className="grid gap-4 sm:grid-cols-2">
          {TRIP_TYPES.map((t) => (
            <li key={t.title} className="rounded-xl border border-gray-200 bg-white p-5">
              <h3 className="text-lg font-bold text-navy">{t.title}</h3>
              <p className="mt-1">{t.text}</p>
              {t.href && (
                <Link href={t.href} className="mt-2 inline-block font-semibold text-navy underline">
                  More about airport transfers
                </Link>
              )}
            </li>
          ))}
        </ul>
      </Section>

      {trips.length > 0 && (
        <Section id="trips" title="Trips">
          <RelatedLinks links={trips.map((t) => ({ href: tripPath(t.slug), label: t.title, text: "Trip details and booking." }))} />
        </Section>
      )}

      <Section id="fares" title="Fares" narrow>
        <p className="text-lg">We do not show fixed fares here, because every trip is different. Send your trip on WhatsApp for a quote.</p>
        <WhatsAppButton
          location="TaxiFares"
          service="taxi"
          label="Send your trip on WhatsApp"
          message="Hello, I would like a taxi quote. Pickup: , Drop: , Date: , Time: , Passengers: "
          className="mt-4"
        />
      </Section>

      <Section id="book" title="Book a taxi" narrow>
        <BookingForm defaultTab="taxi" />
      </Section>

      <Section id="faq" title="Taxi questions" narrow>
        <FAQ items={TAXI_FAQS} />
      </Section>

      <JsonLd data={taxiServiceSchema({ name: "Taxi service in Goa", path: PATH, description: DESCRIPTION })} />
    </>
  );
}
