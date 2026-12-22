import { AIRPORT_PAGE_ENABLED, AIRPORT_SELF_DRIVE_DELIVERY, TAXI_ENABLED } from "./site";
import { enabledTrips, tripPath } from "./trips";

export type NavLink = { href: string; label: string };
export type NavGroup = { label: string; items: NavLink[] };
export type NavItem = NavLink | NavGroup;

export function isGroup(item: NavItem): item is NavGroup {
  return "items" in item;
}

const selfDrive: NavGroup = {
  label: "Self-drive",
  items: [
    { href: "/self-drive-car-rental-goa/", label: "Cars" },
    { href: "/bike-rental-goa/", label: "Bikes & scooters" },
    ...(AIRPORT_SELF_DRIVE_DELIVERY && !TAXI_ENABLED ? [{ href: "/airport-pickup-goa/", label: "Airport delivery" }] : []),
    { href: "/rental-terms/", label: "Rental terms" },
  ],
};

const taxi: NavGroup = {
  label: "Taxi",
  items: [
    { href: "/taxi-service-goa/", label: "All taxi services" },
    ...(AIRPORT_PAGE_ENABLED ? [{ href: "/airport-pickup-goa/", label: "Airport transfers" }] : []),
    { href: "/taxi-service-goa/sedan/", label: "Sedan" },
    { href: "/taxi-service-goa/ertiga/", label: "Ertiga" },
    { href: "/taxi-service-goa/innova/", label: "Innova" },
    ...enabledTrips().map((t) => ({ href: tripPath(t.slug), label: t.title })),
  ],
};

/** Header menu. Taxi group disappears when TAXI_ENABLED is false. */
export const MAIN_NAV: NavItem[] = [
  selfDrive,
  ...(TAXI_ENABLED ? [taxi] : []),
  { href: "/fleet/", label: "Fleet" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

/** Footer link columns: every page. */
export const FOOTER_NAV: NavGroup[] = [
  {
    label: "Self-drive",
    items: [
      { href: "/self-drive-car-rental-goa/", label: "Self-drive cars" },
      { href: "/bike-rental-goa/", label: "Bikes & scooters" },
      { href: "/fleet/", label: "Our fleet" },
      { href: "/rental-terms/", label: "Rental terms" },
    ],
  },
  ...(TAXI_ENABLED ? [{ ...taxi, items: [{ href: "/taxi-service-goa/", label: "Taxi service" }, ...taxi.items.slice(1)] }] : []),
  ...(!TAXI_ENABLED && AIRPORT_PAGE_ENABLED
    ? [{ label: "Airport", items: [{ href: "/airport-pickup-goa/", label: "Airport delivery" }] }]
    : []),
  {
    label: "Information",
    items: [
      { href: "/about/", label: "About us" },
      { href: "/faq/", label: "FAQ" },
      { href: "/contact/", label: "Contact" },
      { href: "/privacy-policy/", label: "Privacy policy" },
      { href: "/terms/", label: "Terms" },
      { href: "/cancellation-refund-policy/", label: "Cancellation & refund policy" },
    ],
  },
];
