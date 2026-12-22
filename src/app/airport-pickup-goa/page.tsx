import { BookingForm } from "@/components/BookingForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactButtonPair } from "@/components/ContactButtons";
import { FAQ } from "@/components/FAQ";
import { JsonLd } from "@/components/JsonLd";
import { DetailList, PageIntro, RelatedLinks, Section, type RelatedLink } from "@/components/PageBlocks";
import { AIRPORT_SELF_DRIVE_DELIVERY, TAXI_ENABLED } from "@/config/site";
import type { Faq } from "@/data/faqs";
import { taxiServiceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { requireAirportPage } from "@/lib/taxi";

const PATH = "/airport-pickup-goa/";

/*
 * Section 1 (taxi transfers) shows when TAXI_ENABLED.
 * Section 2 (self-drive delivery) shows only when AIRPORT_SELF_DRIVE_DELIVERY.
 * No distances, travel times or fares on this page.
 */

const DESCRIPTION = TAXI_ENABLED
  ? AIRPORT_SELF_DRIVE_DELIVERY
    ? "Taxi transfers to and from Mopa and Dabolim airports, or collect a self-drive car or scooter when you land in Goa. Book on WhatsApp."
    : "Taxi transfers to and from Mopa (Manohar International) and Dabolim airports in Goa. Sedan, Ertiga or Innova with a driver. Book on WhatsApp."
  : "Collect your self-drive car or scooter at Mopa or Dabolim airport in Goa. Send your flight details on WhatsApp to book.";

export const metadata = pageMetadata({
  title: TAXI_ENABLED ? "Mopa and Dabolim Airport Taxi in Goa" : "Mopa and Dabolim Airport Pickup in Goa",
  description: DESCRIPTION,
  path: PATH,
});

const AIRPORTS = [
  {
    label: "Mopa",
    value: "Manohar International Airport (GOX), at Mopa in the far north of Goa.",
  },
  {
    label: "Dabolim",
    value: "Goa International Airport (GOI), at Dabolim near Vasco da Gama in South Goa.",
  },
];

const FAQS: Faq[] = [
  ...(TAXI_ENABLED
    ? [
        { question: "Which Goa airports do you serve?", answer: "Both of them: Mopa (Manohar International Airport) and Dabolim (Goa International Airport)." },
        { question: "Where will the driver meet me?", answer: "[MEETING POINT]" },
        { question: "What happens if my flight is late?", answer: "[FLIGHT DELAY POLICY]" },
      ]
    : []),
  ...(AIRPORT_SELF_DRIVE_DELIVERY
    ? [{ question: "Is there a charge to get my self-drive vehicle at the airport?", answer: "[AIRPORT DELIVERY CHARGE]" }]
    : []),
];

const RELATED: RelatedLink[] = TAXI_ENABLED
  ? [
      { href: "/taxi-service-goa/sedan/", label: "Sedan taxi", text: "Two of you and a couple of bags." },
      { href: "/taxi-service-goa/ertiga/", label: "Ertiga taxi", text: "A family arriving together." },
      { href: "/taxi-service-goa/innova/", label: "Innova taxi", text: "A bigger group with plenty of luggage." },
    ]
  : [
      { href: "/self-drive-car-rental-goa/", label: "Self-drive cars", text: "Car types and booking." },
      { href: "/bike-rental-goa/", label: "Bikes and scooters", text: "Two-wheelers and booking." },
    ];

export default function AirportPage() {
  requireAirportPage();
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Airport pickup", path: PATH }]} />
      <PageIntro
        title="Mopa and Dabolim airport pickup in Goa"
        actions={
          <ContactButtonPair
            location="AirportIntro"
            service={TAXI_ENABLED ? "airport_taxi" : "airport_self_drive"}
            message="Hello, I need an airport pickup. My flight: "
            whatsappLabel="Send your flight on WhatsApp"
          />
        }
      >
        <p>Goa has two airports. Wherever you land, send us your flight details and we arrange the rest.</p>
      </PageIntro>

      <Section id="airports" title="The two airports" narrow>
        <DetailList items={AIRPORTS} />
      </Section>

      {TAXI_ENABLED && (
        <Section id="taxi-transfers" title="Taxi transfers to and from the airport" narrow>
          <div className="space-y-3 text-lg">
            <p>We drive you from Mopa or Dabolim to your hotel, villa or home, and back again for your flight.</p>
            <p>Choose a Sedan, an Ertiga or an Innova to match your group and luggage. The fare is quoted on WhatsApp.</p>
            <p>To book, send your flight number, the date and time, the number of passengers and where you are going.</p>
          </div>
        </Section>
      )}

      {AIRPORT_SELF_DRIVE_DELIVERY && (
        <Section id="self-drive-delivery" title="Self-drive vehicle at the airport" narrow>
          <div className="space-y-3 text-lg">
            <p>Prefer to drive yourself? We can bring your self-drive car or scooter to Mopa or Dabolim airport.</p>
            <p>Delivery charge: [AIRPORT DELIVERY CHARGE]</p>
          </div>
        </Section>
      )}

      <Section id="book" title={TAXI_ENABLED ? "Book your airport transfer" : "Book your airport pickup"} narrow>
        {TAXI_ENABLED ? <BookingForm defaultTab="taxi" defaultTripType="Airport transfer" /> : <BookingForm defaultTab="car" />}
      </Section>

      {FAQS.length > 0 && (
        <Section id="faq" title="Airport questions" narrow>
          <FAQ items={FAQS} />
        </Section>
      )}

      <Section id="related" title={TAXI_ENABLED ? "Pick your taxi" : "Pick your vehicle"}>
        <RelatedLinks links={RELATED} />
      </Section>

      {TAXI_ENABLED && (
        <JsonLd data={taxiServiceSchema({ name: "Airport taxi transfers in Goa", path: PATH, description: DESCRIPTION })} />
      )}
    </>
  );
}
