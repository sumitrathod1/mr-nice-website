import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageIntro, Prose } from "@/components/PageBlocks";
import { LEGAL_LAST_UPDATED } from "@/config/legal";
import { BUSINESS, FULL_ADDRESS } from "@/config/site";
import { telHref } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

const PATH = "/privacy-policy/";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${BUSINESS.name} uses your booking details and ID documents, which Google tools this site uses, and how to contact us about your data.`,
  path: PATH,
});

export default function PrivacyPolicyPage() {
  const email = BUSINESS.email ?? "[CONTACT EMAIL]";
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Privacy policy", path: PATH }]} />
      <PageIntro title="Privacy policy">
        <p>This page explains, in plain words, what personal information we use, why, and what you can ask us to do with it.</p>
      </PageIntro>
      <Prose>
        <p className="text-sm text-muted">Last updated: {LEGAL_LAST_UPDATED}</p>

        <h2>Who we are</h2>
        <p>
          {BUSINESS.name}, {FULL_ADDRESS}. In this policy, &quot;we&quot; and &quot;us&quot; mean this business.
        </p>

        <h2>What we collect</h2>
        <h3>When you contact or book with us</h3>
        <p>
          When you message or call us, we receive your phone number (and your WhatsApp profile name) and the booking details you send us (vehicle, dates, times and places). The booking form
          on this website only fills in a WhatsApp message for you. You decide whether to send it.
        </p>
        <h3>When you collect a self-drive vehicle</h3>
        <p>
          We look at your driving licence and a government photo ID. We ask for a masked Aadhaar, which hides most of your Aadhaar number. If we keep a
          copy, we keep it only until the vehicle is returned and the rental is settled. Then we delete the copy or hand it back to you.
        </p>

        <h2>Why we use it</h2>
        <ul>
          <li>To know who is renting the vehicle and to confirm your booking.</li>
          <li>To meet our legal duties as a vehicle rental business.</li>
          <li>To deal with traffic fines or challans issued during your rental.</li>
        </ul>

        <h2>What this website stores</h2>
        <p>
          Nothing. This website has no database and no user accounts. The booking form does not send your details to our server. It opens WhatsApp with
          a message you can read before sending.
        </p>

        <h2>Cookies and tracking</h2>
        <p>
          We use Google Tag Manager. Through it we may run Google Analytics, to count visits and see which pages are useful, and Google Ads, to measure
          and show our adverts. These Google tools can set cookies in your browser.
        </p>
        <p>
          When you tap a WhatsApp or call button, or send the booking form, we record only the type of action, the service, the vehicle and which part of
          the page you used. We do not send your name, phone number or dates to Google.
        </p>
        <p>You can opt out:</p>
        <ul>
          <li>Block or delete cookies in your browser settings.</li>
          <li>
            Install the{" "}
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
              Google Analytics opt-out add-on
            </a>
            .
          </li>
          <li>
            Turn off personalised ads in{" "}
            <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">
              Google My Ad Center
            </a>
            .
          </li>
        </ul>
        <p>WhatsApp is run by Meta. Messages you send us on WhatsApp are also covered by WhatsApp&apos;s own privacy policy.</p>

        <h2>Sharing</h2>
        <p>We do not sell your data. Who we may share it with: [DATA SHARING: CONFIRM]</p>

        <h2>Your rights</h2>
        <p>
          You can ask us what personal data we hold about you, ask us to correct it, or ask us to delete it when we no longer need it. You can also raise
          a complaint with us. India&apos;s Digital Personal Data Protection Act, 2023 gives people rights like these, and we aim to respect them.
        </p>

        <h2>Contact us about your data</h2>
        <p>
          Email: {email}
          <br />
          Phone: <a href={telHref}>{BUSINESS.phoneDisplay}</a>
          <br />
          Or visit us: {FULL_ADDRESS}
        </p>

        <h2>Changes</h2>
        <p>
          If we change this policy, we update the date at the top of this page. See also our <Link href="/terms/">terms and conditions</Link>.
        </p>
      </Prose>
    </>
  );
}
