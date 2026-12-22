import { BUSINESS, FULL_ADDRESS } from "@/config/site";

export const telHref = `tel:${BUSINESS.phoneE164}`;

/** https://wa.me link, optionally with a prefilled message. */
export function whatsappHref(text?: string): string {
  const base = `https://wa.me/${BUSINESS.whatsappE164}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/** Google Maps search link for the shop (no embedded map, for speed). */
export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${BUSINESS.name}, ${FULL_ADDRESS}`,
)}`;

/** Data attributes read by the click tracker in Analytics.tsx. */
export type TrackEvent = "whatsapp_click" | "call_click";

export function trackAttrs(
  event: TrackEvent,
  location: string,
  service = "general",
  vehicle = "none",
) {
  return {
    "data-track": event,
    "data-service": service,
    "data-vehicle": vehicle,
    "data-location": location,
  } as const;
}
