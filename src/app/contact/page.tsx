import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactButtonPair } from "@/components/ContactButtons";
import { ClockIcon, PhoneIcon, PinIcon } from "@/components/Icons";
import { PageIntro, Section } from "@/components/PageBlocks";
import { BUSINESS, EXTERNAL_LINKS, PAYMENT_TEXT } from "@/config/site";
import { mapsHref, telHref, trackAttrs } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

const PATH = "/contact/";

export const metadata = pageMetadata({
  title: "Contact Us: Address, Phone and WhatsApp",
  description: `Call or WhatsApp ${BUSINESS.name} on ${BUSINESS.phoneDisplay}, or visit our shop in Nerul, Bardez, Goa. ${BUSINESS.hours}. We accept ${PAYMENT_TEXT}.`,
  path: PATH,
});

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Contact", path: PATH }]} />
      <PageIntro title="Contact us" actions={<ContactButtonPair location="ContactPage" whatsappLabel="WhatsApp us" callLabel={`Call ${BUSINESS.phoneDisplay}`} />}>
        <p>The quickest way to reach us is WhatsApp or a phone call. You can also visit the shop.</p>
      </PageIntro>

      <Section id="details" title="Our details" narrow>
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-lg font-bold text-navy">{BUSINESS.name}</p>
          <ul className="mt-4 space-y-4">
            <li className="flex gap-3">
              <PinIcon className="mt-1 h-5 w-5 shrink-0 text-navy" />
              <address className="not-italic">
                {BUSINESS.streetAddress}
                <br />
                {BUSINESS.locality}, {BUSINESS.region} {BUSINESS.postalCode}
                <br />
                {BUSINESS.countryName}
              </address>
            </li>
            <li className="flex gap-3">
              <ClockIcon className="mt-1 h-5 w-5 shrink-0 text-navy" />
              <span>{BUSINESS.hours}</span>
            </li>
            <li className="flex gap-3">
              <PhoneIcon className="mt-1 h-5 w-5 shrink-0 text-navy" />
              <a href={telHref} className="underline" {...trackAttrs("call_click", "ContactDetails")}>
                {BUSINESS.phoneDisplay}
              </a>
            </li>
          </ul>
          <p className="mt-4">
            <span className="font-semibold">Payment:</span> we accept {PAYMENT_TEXT}.
          </p>
        </div>
      </Section>

      <Section id="find-us" title="Find us and read reviews" narrow>
        <ul className="space-y-3 text-lg">
          <li>
            <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline">
              Open in Google Maps
            </a>
            {!EXTERNAL_LINKS.googleMaps && <span className="ml-2 text-sm text-muted">[GOOGLE MAPS LINK]</span>}
          </li>
          <li>
            {EXTERNAL_LINKS.googleReviews ? (
              <a href={EXTERNAL_LINKS.googleReviews} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline">
                Read our reviews on Google
              </a>
            ) : (
              <span>
                Read our reviews on Google <span className="text-sm text-muted">[GOOGLE REVIEWS LINK]</span>
              </span>
            )}
          </li>
        </ul>
      </Section>
    </>
  );
}
