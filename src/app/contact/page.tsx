import { StubPage } from "@/components/StubPage";
import { BUSINESS } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

const PATH = "/contact/";

export const metadata = pageMetadata({
  title: "Contact Us",
  description: `Contact ${BUSINESS.name} in Nerul, Goa by phone or WhatsApp.`,
  path: PATH,
  noindex: true,
});

export default function ContactPage() {
  return <StubPage title="Contact us" path={PATH} />;
}
