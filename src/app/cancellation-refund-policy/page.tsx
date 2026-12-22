import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { WhatsAppButton } from "@/components/ContactButtons";
import { PageIntro, Prose } from "@/components/PageBlocks";
import { LEGAL_LAST_UPDATED } from "@/config/legal";
import { BUSINESS } from "@/config/site";
import { telHref } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

const PATH = "/cancellation-refund-policy/";

export const metadata = pageMetadata({
  title: "Cancellation and Refund Policy",
  description: `How to cancel a booking with ${BUSINESS.name}, the cancellation rules, and how refunds are paid back: cash for cash payments, UPI for UPI payments.`,
  path: PATH,
});

export default function CancellationRefundPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Cancellation and refund policy", path: PATH }]} />
      <PageIntro title="Cancellation and refund policy">
        <p>Plans change. Here is how to cancel and how we return your money.</p>
      </PageIntro>
      <Prose>
        <p className="text-sm text-muted">Last updated: {LEGAL_LAST_UPDATED}</p>

        <h2>How to cancel</h2>
        <p>
          Send us a WhatsApp message or call <a href={telHref}>{BUSINESS.phoneDisplay}</a>. Please include your name and booking date so we can find
          your booking.
        </p>
        <WhatsAppButton location="CancellationPage" label="Cancel on WhatsApp" message="Hello, I would like to cancel my booking." />

        <h2>Cancellation rules</h2>
        <p>[CANCELLATION RULES]</p>

        <h2>Refunds</h2>
        <p>We refund you the same way you paid: cash payments are refunded in cash, and UPI payments are refunded by UPI.</p>
        <p>How long a refund takes: [REFUND TIMELINE]</p>

        <h2>Related pages</h2>
        <p>
          See also our <Link href="/rental-terms/">rental terms</Link> and <Link href="/terms/">terms and conditions</Link>.
        </p>
      </Prose>
    </>
  );
}
