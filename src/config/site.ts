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

/**
 * Self-drive delivery at Mopa / Dabolim airport. NOT confirmed yet, so false.
 * While false: the booking form offers only Shop and Hotel for self-drive pickup,
 * and no page claims airport delivery of self-drive vehicles.
 * Taxi airport transfers are not affected.
 */
export const AIRPORT_SELF_DRIVE_DELIVERY = false;

/** The airport page exists when it has something to show. */
export const AIRPORT_PAGE_ENABLED = TAXI_ENABLED || AIRPORT_SELF_DRIVE_DELIVERY;

/**
 * The part of the name after the MR. NICE logo ("Car & Bike Rentals Goa"), shown as text
 * beside the logo in the header and footer.
 */
export function nameBesideLogo(): string {
  return BUSINESS.name.replace(BUSINESS.shortName, "").trim();
}

/** Google Tag Manager container ID. */
export const GTM_ID = "GTM-XXXXXXX";

export const BUSINESS = {
  /** Official name, as on the Google Business Profile and the shop board. */
  name: "Mr. Nice Car & Bike Rentals Goa",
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
  /** Same as paymentAccepted, for use in sentences ("cash or UPI"). */
  paymentMethods: ["cash", "UPI"],
  /** Public contact email. null shows "[CONTACT EMAIL]". */
  email: null as string | null,
  /** Set to { latitude, longitude } once confirmed from Google Maps. */
  geo: null as { latitude: number; longitude: number } | null,
} as const;

/**
 * The business on Google Maps, from the profile's Share link. It resolves to a Google
 * search for the listing, not a /maps/place/ URL, so the share link is used as is.
 * Used by every "Open in Google Maps" link and as hasMap in the AutoRental JSON-LD.
 */
export const GOOGLE_MAPS_URL = "https://share.google/zs4COaRnjVS6NM1oY";

/** Links to the business profile on Google. null shows a visible placeholder. */
export const EXTERNAL_LINKS = {
  googleMaps: GOOGLE_MAPS_URL,
  /** The "Read reviews" link of the Google Business Profile. */
  googleReviews: null as string | null,
};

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

/** "cash or UPI" */
export const PAYMENT_TEXT = BUSINESS.paymentMethods.join(" or ");

/** Alt text of the share image (src/app/opengraph-image.png, made by scripts/generate-brand-assets.mjs). */
export const OG_IMAGE_ALT = `${BUSINESS.name} logo. Self-drive cars, bikes and taxi in Nerul, Goa. Phone ${BUSINESS.phoneDisplay}.`;

/** Absolute URL for a site path. Paths end with "/" because trailingSlash is on. */
export function absoluteUrl(path: string = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${clean}`;
}
