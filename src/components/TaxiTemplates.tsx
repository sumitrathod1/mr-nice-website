import { AIRPORT_PAGE_ENABLED } from "@/config/site";
import { tripPath } from "@/config/trips";
import { TAXI_PAGES, TAXI_SLUGS, type TaxiSlug } from "@/data/taxi-pages";
import type { TripPageContent } from "@/data/trip-pages";
import { findVehicle, vehiclesByType } from "@/data/vehicles";
import { taxiServiceSchema } from "@/lib/schema";
import { BookingForm } from "./BookingForm";
import { Breadcrumbs } from "./Breadcrumbs";
import { ContactButtonPair } from "./ContactButtons";
import { FAQ } from "./FAQ";
import { JsonLd } from "./JsonLd";
import { DetailList, PageIntro, RelatedLinks, Section, type RelatedLink } from "./PageBlocks";
import { VehicleCard, VehicleGrid } from "./VehicleCard";

const TAXI_HUB = { name: "Taxi service", path: "/taxi-service-goa/" };

/** Placeholders for what the fare includes. Same items on every taxi page; the owner fills them in once. */
export const INCLUDED_ITEMS = [
  { label: "Tolls", value: "[TOLLS]" },
  { label: "Parking", value: "[PARKING]" },
  { label: "Waiting time", value: "[WAITING]" },
  { label: "Night charge", value: "[NIGHT CHARGE]" },
];

/** Page for one taxi vehicle: /taxi-service-goa/<sedan|ertiga|innova>/ */
export function TaxiVehiclePage({ slug }: { slug: TaxiSlug }) {
  const c = TAXI_PAGES[slug];
  const path = `/taxi-service-goa/${slug}/`;
  const vehicle = findVehicle(c.vehicleId);
  const others: RelatedLink[] = TAXI_SLUGS.filter((s) => s !== slug).map((s) => ({
    href: `/taxi-service-goa/${s}/`,
    label: `${TAXI_PAGES[s].name} taxi`,
    text: TAXI_PAGES[s].teaser,
  }));
  const related: RelatedLink[] = [
    ...others,
    ...(AIRPORT_PAGE_ENABLED
      ? [{ href: "/airport-pickup-goa/", label: "Airport transfers", text: "Taxi to or from Mopa and Dabolim airports." }]
      : []),
  ];

  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, TAXI_HUB, { name: `${c.name} taxi`, path }]} />
      <PageIntro
        title={c.h1}
        actions={
          <ContactButtonPair
            location={`${c.name}PageIntro`}
            service="taxi"
            message={`Hello, I would like a quote for the ${c.name} taxi.`}
            whatsappLabel="Get a quote on WhatsApp"
          />
        }
      >
        {c.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </PageIntro>

      <Section id="suits" title={c.suitsTitle}>
        <div className="grid gap-6 md:grid-cols-2">
          <ul className="list-disc space-y-2 pl-6 text-lg">
            {c.suits.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          {vehicle && (
            <VehicleCard
              vehicle={vehicle}
              showDetailsLink={false}
              priority
              sizes="(min-width: 1120px) 490px, (min-width: 768px) 45vw, calc(100vw - 64px)"
            />
          )}
        </div>
      </Section>

      <Section id="trips" title={`Trips in the ${c.name}`} narrow>
        <DetailList items={c.trips.map((t) => ({ label: t.type, value: t.text }))} />
      </Section>

      <Section id="included" title="What the fare includes" intro="Fares are quoted per trip on WhatsApp." narrow>
        <DetailList items={INCLUDED_ITEMS} />
      </Section>

      <Section id="book" title={`Book the ${c.name}`} narrow>
        <BookingForm defaultTab="taxi" defaultVehicleId={c.vehicleId} />
      </Section>

      <Section id="faq" title={`${c.name} questions`} narrow>
        <FAQ items={c.faqs} />
      </Section>

      <Section id="related" title="Other taxis and transfers">
        <RelatedLinks links={related} />
      </Section>

      <JsonLd data={taxiServiceSchema({ name: `${c.name} taxi in Goa`, path, description: c.metaDescription })} />
    </>
  );
}

/** Page for one taxi trip: /taxi-service-goa/<trip-slug>/ */
export function TripPage({ content: c }: { content: TripPageContent }) {
  const path = tripPath(c.slug);
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, TAXI_HUB, { name: c.h1, path }]} />
      <PageIntro
        title={c.h1}
        actions={
          <ContactButtonPair
            location="TripPageIntro"
            service="taxi"
            message={`Hello, I would like a quote for: ${c.h1}.`}
            whatsappLabel="Get a quote on WhatsApp"
          />
        }
      >
        {c.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </PageIntro>

      {c.about.map((block, i) => (
        <Section key={block.title} id={`about-${i + 1}`} title={block.title} narrow>
          <div className="space-y-3 text-lg">
            {block.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Section>
      ))}

      <Section id="vehicles" title="Choose your taxi" intro={c.vehicleIntro}>
        <VehicleGrid vehicles={vehiclesByType("taxi")} priorityFirstImage />
      </Section>

      <Section id="details" title="Trip details" intro="Fares depend on your group and route. Send the trip on WhatsApp for a quote." narrow>
        <DetailList
          items={[
            { label: "Duration", value: c.details.duration },
            { label: "Pickup areas", value: c.details.pickupAreas },
            { label: "What's included", value: c.details.included },
          ]}
        />
      </Section>

      <Section id="book" title="Ask for this trip" narrow>
        <BookingForm defaultTab="taxi" defaultTripType={c.tripType} tripName={c.h1} />
      </Section>

      <Section id="faq" title="Questions about this trip" narrow>
        <FAQ items={c.faqs} />
      </Section>

      <JsonLd data={taxiServiceSchema({ name: c.h1, path, description: c.metaDescription })} />
    </>
  );
}
