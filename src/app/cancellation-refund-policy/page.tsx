import { StubPage } from "@/components/StubPage";
import { BUSINESS } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

const PATH = "/cancellation-refund-policy/";

export const metadata = pageMetadata({
  title: "Cancellation & Refund Policy",
  description: `Cancellation and refund rules for bookings with ${BUSINESS.name}.`,
  path: PATH,
  noindex: true,
});

export default function CancellationRefundPage() {
  return <StubPage title="Cancellation & refund policy" path={PATH} />;
}
