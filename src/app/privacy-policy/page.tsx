import { StubPage } from "@/components/StubPage";
import { BUSINESS } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

const PATH = "/privacy-policy/";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${BUSINESS.name} handles your personal information.`,
  path: PATH,
  noindex: true,
});

export default function PrivacyPolicyPage() {
  return <StubPage title="Privacy policy" path={PATH} />;
}
