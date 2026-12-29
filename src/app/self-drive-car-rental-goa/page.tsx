import Link from "next/link";
import { BookingForm } from "@/components/BookingForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactButtonPair } from "@/components/ContactButtons";
import { FAQ } from "@/components/FAQ";
import { BulletBox, PageIntro, RelatedLinks, Section, Steps, type RelatedLink } from "@/components/PageBlocks";
import { VehicleList } from "@/components/VehicleList";
import { AIRPORT_PAGE_ENABLED, AIRPORT_SELF_DRIVE_DELIVERY, BUSINESS, PAYMENT_TEXT } from "@/config/site";
import { SELF_DRIVE_FAQS } from "@/data/faqs";
import { pageMetadata } from "@/lib/seo";

const PATH = "/self-drive-car-rental-goa/";

export const metadata = pageMetadata({
  title: "Self-Drive Car Rental in Goa, Pickup in Nerul",
  description: `Hire a self-drive car in Goa from our shop in Nerul. No kilometre limit. Pay by ${PAYMENT_TEXT}. Send your dates on WhatsApp. ${BUSINESS.hours}.`,
  path: PATH,
});

const STEPS = [
  { title: "Pick a car", text: "Look at the cars below and decide what fits your group and luggage." },
  { title: "Send the form", text: "Add your pickup and return times. WhatsApp opens with everything filled in. We reply with the rate and confirm the car." },
  {
    title: "Collect the keys",
    text: AIRPORT_SELF_DRIVE_DELIVERY
      ? "Show your licence and ID at our Nerul shop or at the airport, and drive off."
      : "Show your licence and ID at our Nerul shop, and drive off.",
  },
];

const RELATED: RelatedLink[] = [
  { href: "/bike-rental-goa/", label: "Bike and scooter rental", text: "Prefer two wheels? Rent a scooter or a bike instead." },
  ...(AIRPORT_PAGE_ENABLED
    ? [
        {
          href: "/airport-pickup-goa/",
          label: AIRPORT_SELF_DRIVE_DELIVERY ? "Airport pickup" : "Airport transfers",
          text: AIRPORT_SELF_DRIVE_DELIVERY ? "Get your car at Mopa or Dabolim airport." : "Landing in Goa? Book a taxi from the airport to Nerul.",
        },
      ]
    : []),
  { href: "/rental-terms/", label: "Rental terms", text: "Deposit, fuel, late return, damage and the other rules." },
];

export default function SelfDriveCarPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Self-drive car rental", path: PATH }]} />
      <PageIntro
        title="Self-drive car rental in Goa"
        actions={<ContactButtonPair location="CarPageIntro" service="self_drive_car" message="Hello, I want to rent a self-drive car." />}
      >
        <p>Collect a self-drive car from our shop in Nerul and explore Goa at your own pace.</p>
        <p>We are {BUSINESS.hours.toLowerCase()}, and there is no kilometre limit.</p>
      </PageIntro>

      <Section id="cars" title="Our self-drive cars" intro="Pick a type to filter the list. Ask for the rate on WhatsApp, or tap Book to fill in the form below.">
        {/* "Book" scrolls to the form below and selects that car there. */}
        <VehicleList type="car" listId="car-list" bookHref={() => "#book"} priorityFirstImage />
      </Section>

      <Section id="what-you-need" title="What you need" narrow>
        <BulletBox>
          <li>A driving licence that allows you to drive a car. Bring the original card.</li>
          <li>One government photo ID. We ask for a masked Aadhaar, which hides most of the number.</li>
          <li>Payment by {PAYMENT_TEXT}.</li>
        </BulletBox>
        <p className="mt-3">
          Deposit, fuel and other rules are in our{" "}
          <Link href="/rental-terms/" className="font-semibold text-navy underline">
            rental terms
          </Link>
          .
        </p>
      </Section>

      <Section id="how-it-works" title="How it works">
        <Steps steps={STEPS} />
      </Section>

      <Section id="book" title="Book a self-drive car" intro="Choose a car and your times. You can change anything on WhatsApp later." narrow>
        <BookingForm defaultTab="car" />
      </Section>

      <Section id="faq" title="Self-drive car questions" narrow>
        <FAQ items={SELF_DRIVE_FAQS} />
      </Section>

      <Section id="related" title="You may also need">
        <RelatedLinks links={RELATED} />
      </Section>
    </>
  );
}
