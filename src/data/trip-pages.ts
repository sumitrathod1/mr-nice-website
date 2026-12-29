import type { TripSlug } from "@/config/trips";
import type { TripType } from "@/components/BookingForm";
import type { Faq } from "./faqs";

/** Trips that use the generic trip template (the sightseeing tours have their own: tour-pages.ts). */
export type GenericTripSlug = Exclude<TripSlug, "north-goa-tour" | "south-goa-tour">;

export type TripPageContent = {
  slug: GenericTripSlug;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  /** "What the trip is": one or more titled blocks. */
  about: { title: string; paragraphs: string[] }[];
  vehicleIntro: string;
  details: { duration: string; pickupAreas: string; included: string };
  tripType: TripType;
  faqs: Faq[];
};

/*
 * Trip pages. Both trips are [UNCONFIRMED] and switched off in
 * src/config/trips.ts, so these pages return 404 until enabled.
 * Only general, checkable place facts. No fares, durations or permit claims.
 */
export const TRIP_PAGES: Record<GenericTripSlug, TripPageContent> = {
  "dudhsagar-trip": {
    slug: "dudhsagar-trip",
    metaTitle: "Dudhsagar Falls Trip by Taxi from Nerul",
    metaDescription:
      "Plan a day trip to Dudhsagar Falls on the Goa-Karnataka border by taxi from Nerul. Pick a Sedan, Ertiga or Innova and send us your date on WhatsApp.",
    h1: "Dudhsagar trip by taxi",
    intro: [
      "Dudhsagar Falls is a large waterfall in the hills of eastern Goa. With a taxi and driver, everyone in the group can enjoy the ride there.",
    ],
    about: [
      {
        title: "About Dudhsagar Falls",
        paragraphs: [
          "Dudhsagar Falls is on the Mandovi river, in the Western Ghats, on the border between Goa and Karnataka.",
          "Where the taxi drops you and how you reach the falls from there: [DROP POINT: CONFIRM]",
        ],
      },
    ],
    vehicleIntro: "All three taxis can be booked for this trip. Choose by group size.",
    details: { duration: "[DURATION]", pickupAreas: "[PICKUP AREAS]", included: "[WHAT'S INCLUDED]" },
    tripType: "Full day",
    faqs: [
      { question: "When can we visit Dudhsagar?", answer: "[SEASON: CONFIRM]" },
      { question: "Does the taxi go all the way to the waterfall?", answer: "[DROP POINT: CONFIRM]" },
      { question: "What should we bring?", answer: "[WHAT TO BRING]" },
    ],
  },
  "outstation-taxi": {
    slug: "outstation-taxi",
    metaTitle: "Outstation Taxi from Goa",
    metaDescription:
      "Book an outstation taxi from Goa to another city or state with a driver. Choose a Sedan, Ertiga or Innova and get a quote for your route on WhatsApp.",
    h1: "Outstation taxi from Goa",
    intro: [
      "An outstation taxi takes you beyond Goa, to a city or town in another state, with the same driver for the whole way.",
    ],
    about: [
      {
        title: "Where we go",
        paragraphs: [
          "Destinations: [DESTINATIONS]",
          "One-way or return trips: [CONFIRM: ONE-WAY AND RETURN]",
        ],
      },
    ],
    vehicleIntro: "For long drives, choose a taxi with room for everyone and the bags.",
    details: { duration: "[DURATION]", pickupAreas: "[PICKUP AREAS]", included: "[WHAT'S INCLUDED]" },
    tripType: "One-way",
    faqs: [
      { question: "Which cities can you drive us to?", answer: "[DESTINATIONS]" },
      { question: "Who pays for the driver's food and stay on a trip of several days?", answer: "[DRIVER ALLOWANCE]" },
      { question: "Are interstate taxes and tolls in the quote?", answer: "[TOLLS]" },
    ],
  },
};
