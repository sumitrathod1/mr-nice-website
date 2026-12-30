import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageIntro, Prose } from "@/components/PageBlocks";
import { LEGAL_LAST_UPDATED } from "@/config/legal";
import { PAYMENT_TEXT } from "@/config/site";
import { AREA_LIMITS_POLICY, DAMAGE_POLICY, FINES_POLICY, FUEL_POLICY, MIN_AGE_POLICY } from "@/data/faqs";
import { pageMetadata } from "@/lib/seo";

const PATH = "/rental-terms/";

export const metadata = pageMetadata({
  title: "Rental Terms for Self-Drive Cars and Bikes",
  description:
    "The rules for renting a self-drive car, bike or scooter from us in Nerul: documents, kilometres, payment, deposit, fuel, damage, fines and driving area.",
  path: PATH,
});

export default function RentalTermsPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Rental terms", path: PATH }]} />
      <PageIntro title="Rental terms">
        <p>These rules apply when you rent a self-drive car, bike or scooter from us. Please read them before you book.</p>
      </PageIntro>
      <Prose>
        <p className="text-sm text-muted">Last updated: {LEGAL_LAST_UPDATED}</p>

        <h2 id="documents">Documents</h2>
        <p>At pickup you must show:</p>
        <ul>
          <li>
            A valid driving licence for the class of vehicle you rent: a car licence for a car, or a two-wheeler licence for a scooter or bike. We need to
            see the original licence.
          </li>
          <li>One government photo ID. We ask for a masked Aadhaar. A masked Aadhaar shows only the last four digits of the Aadhaar number.</li>
        </ul>
        <p>
          How we handle copies of these documents is explained in our <Link href="/privacy-policy/">privacy policy</Link>.
        </p>

        <h2 id="kilometres">Kilometres</h2>
        <p>There is no kilometre limit on any rental.</p>

        <h2 id="payment">Payment</h2>
        <p>We accept {PAYMENT_TEXT}.</p>

        <h2 id="deposit">Deposit</h2>
        <p>
          A refundable security deposit is required for every self-drive rental. We tell you the amount on call or WhatsApp before you book. Payment by
          {PAYMENT_TEXT}. It is returned when the vehicle comes back and is checked.
        </p>

        <h2 id="fuel">Fuel</h2>
        <p>{FUEL_POLICY}</p>

        <h2 id="damage">Damage</h2>
        <p>{DAMAGE_POLICY}</p>

        <h2 id="fines">Traffic fines and challans</h2>
        <p>{FINES_POLICY}</p>

        <h2 id="minimum-age">Minimum age</h2>
        <p>{MIN_AGE_POLICY}</p>

        <h2 id="area">Where you can drive</h2>
        <p>{AREA_LIMITS_POLICY}</p>

        <h2 id="more">More information</h2>
        <p>
          Cancellations are covered in our <Link href="/cancellation-refund-policy/">cancellation and refund policy</Link>. Website use and general
          booking terms are on our <Link href="/terms/">terms and conditions</Link> page.
        </p>
      </Prose>
    </>
  );
}
