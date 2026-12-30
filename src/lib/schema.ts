import { BUSINESS, GOOGLE_MAPS_URL, SITE_URL, absoluteUrl } from "@/config/site";
import type { Faq } from "@/data/faqs";
import { hasPlaceholder } from "./content";

export const BUSINESS_ID = `${SITE_URL}/#business`;

/** AutoRental (LocalBusiness) schema. Rendered on every page from the root layout. */
export function autoRentalSchema() {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    "@id": BUSINESS_ID,
    name: BUSINESS.name,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/logo/mr-nice-logo-white.png"),
    image: absoluteUrl("/logo/mr-nice-logo-white.png"),
    telephone: BUSINESS.phoneE164,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.streetAddress,
      addressLocality: BUSINESS.locality,
      addressRegion: BUSINESS.region,
      postalCode: BUSINESS.postalCode,
      addressCountry: BUSINESS.country,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: BUSINESS.openingHours.days,
        opens: BUSINESS.openingHours.opens,
        closes: BUSINESS.openingHours.closes,
      },
    ],
    paymentAccepted: BUSINESS.paymentAccepted,
    hasMap: GOOGLE_MAPS_URL,
  };
  if (BUSINESS.geo) {
    schema.geo = {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.latitude,
      longitude: BUSINESS.geo.longitude,
    };
  }
  return schema;
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

/**
 * FAQPage schema with only the questions that have a real answer.
 * Returns null when no question has one, so no FAQPage is output at all.
 */
export function faqSchema(faqs: Faq[]) {
  const real = faqs.filter((f) => !hasPlaceholder(f.answer) && !hasPlaceholder(f.question));
  if (real.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: real.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

/** TaxiService schema for taxi pages. The provider is the AutoRental business entity. */
export function taxiServiceSchema({ name, path, description }: { name: string; path: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    name,
    description,
    url: absoluteUrl(path),
    provider: { "@id": BUSINESS_ID },
    areaServed: { "@type": "State", name: BUSINESS.region },
  };
}
