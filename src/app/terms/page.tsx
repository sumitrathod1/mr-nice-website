import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageIntro, Prose } from "@/components/PageBlocks";
import { LEGAL_LAST_UPDATED } from "@/config/legal";
import { BUSINESS, PAYMENT_TEXT, TAXI_ENABLED } from "@/config/site";
import { telHref } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

const PATH = "/terms/";

export const metadata = pageMetadata({
  title: "Terms and Conditions",
  description: `Terms for using the ${BUSINESS.name} website and the basics of booking with us: requests, confirmation, payment and governing law.`,
  path: PATH,
});

export default function TermsPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Terms and conditions", path: PATH }]} />
      <PageIntro title="Terms and conditions">
        <p>By using this website or booking with us, you agree to these terms.</p>
      </PageIntro>
      <Prose>
        <p className="text-sm text-muted">Last updated: {LEGAL_LAST_UPDATED}</p>

        <h2>About this website</h2>
        <p>
          This website belongs to {BUSINESS.name}. It gives information about our vehicles and services and helps you send us a booking request on
          WhatsApp.
        </p>

        <h2>Information on the website</h2>
        <p>
          We try to keep the information correct, but vehicle types, availability and details can change. Text in square brackets is still being
          confirmed. Rates are not listed on the website. Please check the details with us before you book.
        </p>

        <h2>Booking requests</h2>
        <p>
          Sending the booking form or a WhatsApp message is a request, not a confirmed booking. Your booking is confirmed only when we confirm it to you on
          WhatsApp or by phone.
        </p>
        <p>
          Self-drive rentals also follow our <Link href="/rental-terms/">rental terms</Link>. Cancellations follow our{" "}
          <Link href="/cancellation-refund-policy/">cancellation and refund policy</Link>.
        </p>

        <h2>Prices and payment</h2>
        <p>We tell you the rate on call or WhatsApp before you book. We accept {PAYMENT_TEXT}. When to pay: [PAYMENT TIMING]</p>

        {TAXI_ENABLED && (
          <>
            <h2>Taxi bookings</h2>
            <p>Taxi fares are quoted for each trip. What the fare includes: [TAXI FARE TERMS]</p>
          </>
        )}

        <h2>Our responsibility</h2>
        <p>[LIABILITY: CONFIRM]</p>

        <h2>Links to other websites</h2>
        <p>
          This website links to WhatsApp and Google Maps. Those services have their own terms and privacy policies. How we handle your data is explained
          in our <Link href="/privacy-policy/">privacy policy</Link>.
        </p>

        <h2>Changes to these terms</h2>
        <p>We may update these terms. The date at the top shows the latest version.</p>

        <h2>Governing law</h2>
        <p>These terms are governed by the laws of India. Disputes: [CONFIRM: courts in Goa]</p>

        <h2>Contact</h2>
        <p>
          Questions about these terms? Call <a href={telHref}>{BUSINESS.phoneDisplay}</a> or visit our <Link href="/contact/">contact page</Link>.
        </p>
      </Prose>
    </>
  );
}
