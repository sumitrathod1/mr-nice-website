import { AIRPORT_PAGE_ENABLED } from "@/config/site";
import { TRIPS, tripPath } from "@/config/trips";
import { TAXI_FARE_TEXT } from "@/data/faqs";
import { TAXI_PAGES, TAXI_SLUGS, type TaxiSlug } from "@/data/taxi-pages";
import { TOUR_PAGES, TOUR_TIMING, type TourPageContent } from "@/data/tour-pages";
import type { TripPageContent } from "@/data/trip-pages";
import { findVehicle, taxiCapacity, taxiCapacityList, vehiclesByType } from "@/data/vehicles";
import { taxiServiceSchema } from "@/lib/schema";
import { BookingForm } from "./BookingForm";
import { Breadcrumbs } from "./Breadcrumbs";
import { ContactButtonPair, WhatsAppButton } from "./ContactButtons";
import { FAQ } from "./FAQ";
import { JsonLd } from "./JsonLd";
import { BulletBox, DetailList, PageIntro, RelatedLinks, Section, type RelatedLink } from "./PageBlocks";
import { Photo } from "./Photo";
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
        {taxiCapacity(vehicle) !== null && <p className="font-semibold">Up to {taxiCapacity(vehicle)} passengers.</p>}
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

      <Section id="included" title="What the fare includes" intro={TAXI_FARE_TEXT} narrow>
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

      <Section id="details" title="Trip details" intro={TAXI_FARE_TEXT} narrow>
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

/** "Name: description" -> bold name, then the description (the owner's text is kept as is). */
function splitStop(stop: string): { name: string; text: string } {
  const i = stop.indexOf(": ");
  return i === -1 ? { name: stop, text: "" } : { name: stop.slice(0, i), text: stop.slice(i + 2) };
}

/** Sightseeing tour page: /taxi-service-goa/<north-goa-tour|south-goa-tour>/ */
export function TourPage({ content: c }: { content: TourPageContent }) {
  const path = tripPath(c.slug);
  const photo = findVehicle(c.photoVehicleId)?.image ?? null;
  const quoteMessage = `Hello, I would like a quote for the ${c.tourName}. Hotel: , Date: , Group size: `;
  const [pickupLabel, ...pickupRest] = c.pickupDrop.split(": ");
  const otherTourLinks: RelatedLink[] = (Object.values(TOUR_PAGES) as TourPageContent[])
    .filter((t) => t.slug !== c.slug && TRIPS.some((trip) => trip.slug === t.slug && trip.enabled))
    .map((t) => ({ href: tripPath(t.slug), label: t.h1, text: TRIPS.find((trip) => trip.slug === t.slug)?.summary ?? "" }));
  const related: RelatedLink[] = [
    ...otherTourLinks,
    { href: TAXI_HUB.path, label: "All taxi services", text: "Airport transfers, one-way rides, full days and our Sedan, Ertiga and Innova." },
  ];

  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, TAXI_HUB, { name: c.h1, path }]} />
      <PageIntro
        title={c.h1}
        actions={<ContactButtonPair location="TourPageIntro" service="taxi" message={quoteMessage} whatsappLabel="Get a quote on WhatsApp" />}
      >
        {c.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </PageIntro>

      <Section id="overview" title="The tour at a glance">
        <div className="grid items-start gap-6 md:grid-cols-2">
          <div className="space-y-3 rounded-xl border border-gray-200 bg-white p-5 text-lg">
            <p>
              <strong className="text-navy">Tour timing:</strong> {TOUR_TIMING}
            </p>
            <p>
              <strong className="text-navy">{pickupLabel}:</strong> {pickupRest.join(": ")}
            </p>
            <p>
              <strong className="text-navy">Vehicle:</strong> {taxiCapacityList()}, with a driver.
            </p>
          </div>
          {photo && <Photo photo={photo} priority sizes="(min-width: 1120px) 536px, (min-width: 768px) 46vw, calc(100vw - 32px)" />}
        </div>
      </Section>

      <Section id="stops" title="Stops on the tour" narrow>
        <ol className="list-decimal space-y-3 rounded-xl border border-gray-200 bg-white p-5 pl-10 text-lg marker:font-bold marker:text-navy">
          {c.stops.map((stop) => {
            const { name, text } = splitStop(stop);
            return (
              <li key={stop}>
                <strong className="text-navy">{name}</strong>
                {text && <>: {text}</>}
              </li>
            );
          })}
        </ol>
      </Section>

      <Section id="not-included" title="Not included" narrow>
        <BulletBox>
          {c.notIncluded.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </BulletBox>
      </Section>

      <Section id="fare" title="Fare" narrow>
        <p className="text-lg">
          <strong className="text-navy">Fare:</strong> send your hotel, date and group size on WhatsApp for a quote.
        </p>
        <WhatsAppButton location="TourFare" service="taxi" label="Ask for a quote on WhatsApp" message={quoteMessage} className="mt-4" />
      </Section>

      <Section id="book" title={`Book the ${c.tourName}`} narrow>
        <BookingForm defaultTab="taxi" defaultTripType="Sightseeing" tripName={c.tourName} />
      </Section>

      <Section id="faq" title="Questions about this tour" narrow>
        <FAQ items={c.faqs} />
      </Section>

      <Section id="related" title="More from our taxi service">
        <RelatedLinks links={related} />
      </Section>

      <JsonLd data={taxiServiceSchema({ name: c.h1, path, description: c.metaDescription })} />
    </>
  );
}
