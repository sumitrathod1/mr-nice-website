import { StubPage } from "@/components/StubPage";
import { BUSINESS } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

const PATH = "/terms/";

export const metadata = pageMetadata({
  title: "Terms and Conditions",
  description: `Rental and booking terms of ${BUSINESS.name}, Nerul, Goa.`,
  path: PATH,
  noindex: true,
});

export default function TermsPage() {
  return <StubPage title="Terms and conditions" path={PATH} />;
}
