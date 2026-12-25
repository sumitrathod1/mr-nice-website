import Link from "next/link";
import { BookingForm } from "@/components/BookingForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactButtonPair } from "@/components/ContactButtons";
import { FAQ } from "@/components/FAQ";
import { BulletBox, PageIntro, RelatedLinks, Section, Steps, type RelatedLink } from "@/components/PageBlocks";
import { VehicleGrid } from "@/components/VehicleCard";
import { AIRPORT_PAGE_ENABLED, AIRPORT_SELF_DRIVE_DELIVERY, BUSINESS, PAYMENT_TEXT } from "@/config/site";
import { BIKE_FAQS } from "@/data/faqs";
import { vehiclesByType } from "@/data/vehicles";
import { pageMetadata } from "@/lib/seo";

const PATH = "/bike-rental-goa/";

export const metadata = pageMetadata({
  title: "Bike and Scooter Rental in Goa, Nerul",
  description: `Rent a scooter or bike in Goa from Nerul. Bring a two-wheeler licence and a photo ID, pay by ${PAYMENT_TEXT}, and ride with no kilometre limit.`,
  path: PATH,
});

const STEPS = [
  { title: "Choose scooter or bike", text: "A scooter is easy in traffic. A geared bike needs a licence that covers gears." },
  { title: "Tell us your times", text: "Send the form below. We answer on WhatsApp with what is free and the daily price." },
  { title: "Ride away from Nerul", text: "Come to the shop with your licence and ID, collect the keys and go." },
];

const RELATED: RelatedLink[] = [
  { href: "/self-drive-car-rental-goa/", label: "Self-drive cars", text: "Travelling as a family or in the rain? A car may suit you better." },
  ...(AIRPORT_PAGE_ENABLED
    ? [
        {
          href: "/airport-pickup-goa/",
          label: AIRPORT_SELF_DRIVE_DELIVERY ? "Airport pickup" : "Airport transfers",
          text: AIRPORT_SELF_DRIVE_DELIVERY ? "Collect your vehicle when you land." : "Get to Nerul from the airport by taxi, then pick up your scooter.",
        },
      ]
    : []),
  { href: "/rental-terms/", label: "Rental terms", text: "Read the rules on deposit, fuel, fines and damage before you ride." },
];

export default function BikeRentalPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Bike and scooter rental", path: PATH }]} />
      <PageIntro
        title="Bike and scooter rental in Goa"
        actions={<ContactButtonPair location="BikePageIntro" service="bike_scooter" message="Hello, I want to rent a scooter or bike." />}
      >
        <p>Hire a scooter or a bike from our Nerul shop. Two wheels make short trips simple and parking easy.</p>
        <p>The shop is {BUSINESS.hours.toLowerCase()}.</p>
      </PageIntro>

      <Section id="two-wheelers" title="Scooters and bikes" intro="We confirm which scooter or bike is free when you message us.">
        <VehicleGrid vehicles={vehiclesByType("bike")} priorityFirstImage />
      </Section>

      <Section id="before-you-ride" title="Before you ride" narrow>
        <BulletBox>
          <li>Your original driving licence must cover two-wheelers. For a geared bike it must include motorcycles with gear (MCWG).</li>
          <li>Bring one government photo ID as well. A masked Aadhaar is what we ask for.</li>
          <li>Helmets: [HELMETS: CONFIRM]</li>
          <li>Pay by {PAYMENT_TEXT}.</li>
        </BulletBox>
        <p className="mt-3">
          The full rules are on our{" "}
          <Link href="/rental-terms/" className="font-semibold text-navy underline">
            rental terms
          </Link>{" "}
          page.
        </p>
      </Section>

      <Section id="how-it-works" title="Three steps to your scooter">
        <Steps steps={STEPS} />
      </Section>

      <Section id="book" title="Book a scooter or bike" narrow>
        <BookingForm defaultTab="bike" />
      </Section>

      <Section id="faq" title="Scooter and bike questions" narrow>
        <FAQ items={BIKE_FAQS} />
      </Section>

      <Section id="related" title="Related pages">
        <RelatedLinks links={RELATED} />
      </Section>
    </>
  );
}
