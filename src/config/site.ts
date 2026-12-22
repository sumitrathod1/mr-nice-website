/**
 * Single source of truth for business details and site settings.
 * Header, footer, contact blocks, JSON-LD, canonical URLs, sitemap, robots
 * and the host-handling proxy all read from here. Do not hard-code these
 * values anywhere else.
 */

/** Production origin, without a trailing slash. Must start with https://www. */
export const SITE_URL = "https://www.[DOMAIN]";

/** Turn the taxi service on or off across the whole site. */
export const TAXI_ENABLED = true;

/** Google Tag Manager container ID. */
export const GTM_ID = "GTM-XXXXXXX";

export const BUSINESS = {
  name: "Mr. Nice Tours & Travels",
  /** Short brand name used only to keep page titles under 60 characters. */
  shortName: "Mr. Nice",
  streetAddress: "Shop No. 332, B. Bhatti Waddo, Club LPK Road",
  locality: "Nerul, Bardez",
  region: "Goa",
  postalCode: "403114",
  country: "IN",
  countryName: "India",
  phoneDisplay: "+91 98221 57452",
  phoneE164: "+919822157452",
  whatsappE164: "919822157452",
  hours: "Open 24 hours",
  /** Machine-readable form of `hours` for JSON-LD. */
  openingHours: {
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
  paymentAccepted: "Cash, UPI",
  /** Set to { latitude, longitude } once confirmed from Google Maps. */
  geo: null as { latitude: number; longitude: number } | null,
} as const;

/**
 * Hostname of SITE_URL (e.g. "www.example.com").
 * Parsed with string operations on purpose: the "[DOMAIN]" placeholder is not
 * a valid URL host, so `new URL(SITE_URL)` would throw until it is replaced.
 */
export const SITE_HOST = SITE_URL.replace(/^https?:\/\//, "")
  .replace(/[/:].*$/, "")
  .toLowerCase();

/** Hostname without the leading "www." (the bare domain). */
export const BARE_HOST = SITE_HOST.replace(/^www\./, "");

/** Full single-line postal address. */
export const FULL_ADDRESS = `${BUSINESS.streetAddress}, ${BUSINESS.locality}, ${BUSINESS.region} ${BUSINESS.postalCode}`;

/** Absolute URL for a site path. Paths end with "/" because trailingSlash is on. */
export function absoluteUrl(path: string = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${clean}`;
}
