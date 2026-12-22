import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQ } from "@/components/FAQ";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro, Section } from "@/components/PageBlocks";
import { FAQ_GROUPS } from "@/data/faqs";
import { TAXI_ENABLED } from "@/config/site";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const PATH = "/faq/";

export const metadata = pageMetadata({
  title: TAXI_ENABLED ? "Questions about Car, Bike and Taxi Hire in Goa" : "Questions about Car and Bike Rental in Goa",
  description: TAXI_ENABLED
    ? "Answers about renting a self-drive car, bike or scooter, booking a taxi, paying and cancelling with us in Nerul, Goa, all in one place."
    : "Answers about renting a self-drive car, bike or scooter, paying and cancelling with us in Nerul, Goa, all in one place.",
  path: PATH,
});

export default function FaqPage() {
  // One FAQPage schema for the whole page (placeholder answers are skipped).
  const schema = faqSchema(FAQ_GROUPS.flatMap((g) => g.items));
  return (
    <>
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "FAQ", path: PATH }]} />
      <PageIntro title="Frequently asked questions">
        <p>Can&apos;t find your answer? Message us on WhatsApp or see our <Link href="/contact/" className="font-semibold text-navy underline">contact page</Link>.</p>
      </PageIntro>
      <nav aria-label="FAQ topics" className="container-page">
        <ul className="flex flex-wrap gap-2">
          {FAQ_GROUPS.map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`} className="inline-flex min-h-11 items-center rounded-full border border-gray-500 bg-white px-4 text-sm font-semibold text-navy">
                {g.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {FAQ_GROUPS.map((g) => (
        <Section key={g.id} id={g.id} title={g.title} narrow>
          <FAQ items={g.items} withSchema={false} />
        </Section>
      ))}
      {schema && <JsonLd data={schema} />}
    </>
  );
}
