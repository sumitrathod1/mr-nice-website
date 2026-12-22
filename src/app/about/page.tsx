import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactButtonPair } from "@/components/ContactButtons";
import { PageIntro, RelatedLinks, Section, type RelatedLink } from "@/components/PageBlocks";
import { BUSINESS, TAXI_ENABLED } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

const PATH = "/about/";

export const metadata = pageMetadata({
  title: TAXI_ENABLED ? "About Us: Car, Bike and Taxi Hire in Nerul" : "About Us: Car and Bike Hire in Nerul",
  description: TAXI_ENABLED
    ? `Who we are: ${BUSINESS.name}, a self-drive car, bike and taxi business with a shop in Nerul, Goa, ${BUSINESS.hours.toLowerCase()}.`
    : `Who we are: ${BUSINESS.name}, a self-drive car and bike rental shop in Nerul, Goa, ${BUSINESS.hours.toLowerCase()}.`,
  path: PATH,
});

const SERVICES: RelatedLink[] = [
  { href: "/self-drive-car-rental-goa/", label: "Self-drive cars", text: "Cars you drive yourself." },
  { href: "/bike-rental-goa/", label: "Bikes and scooters", text: "Two-wheelers for getting around." },
  ...(TAXI_ENABLED ? [{ href: "/taxi-service-goa/", label: "Taxi", text: "A car with one of our drivers." }] : []),
];

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About us", path: PATH }]} />
      <PageIntro title={`About ${BUSINESS.name}`}>
        <p>
          We are a local {TAXI_ENABLED ? "car, bike and taxi" : "car and bike"} hire business with a shop in {BUSINESS.locality}, {BUSINESS.region}.
        </p>
        <p>The shop is {BUSINESS.hours.toLowerCase()}, so you can reach us whenever you need us.</p>
      </PageIntro>

      <Section id="story" title="Our story" narrow>
        <p className="text-lg">[OWNER STORY]</p>
      </Section>

      <Section id="what-we-do" title="What we do">
        <RelatedLinks links={SERVICES} />
      </Section>

      <Section id="visit" title="Come and see us" narrow>
        <address className="mb-4 not-italic text-lg">
          {BUSINESS.streetAddress}, {BUSINESS.locality}, {BUSINESS.region} {BUSINESS.postalCode}
        </address>
        <ContactButtonPair location="AboutPage" whatsappLabel="Message us on WhatsApp" />
      </Section>
    </>
  );
}
