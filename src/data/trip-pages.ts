import type { TripSlug } from "@/config/trips";
import type { TripType } from "@/components/BookingForm";
import type { Faq } from "./faqs";

export type TripPageContent = {
  slug: TripSlug;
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
 * Trip pages. All three trips are [UNCONFIRMED] and switched off in
 * src/config/trips.ts, so these pages return 404 until enabled.
 * Only general, checkable place facts. No fares, durations or permit claims.
 */
export const TRIP_PAGES: Record<TripSlug, TripPageContent> = {
  "goa-sightseeing": {
    slug: "goa-sightseeing",
    metaTitle: "Goa Sightseeing Taxi: North and South Goa",
    metaDescription:
      "See North Goa or South Goa by taxi with a driver from Nerul. Choose a Sedan, Ertiga or Innova and ask for a sightseeing quote on WhatsApp.",
    h1: "Goa sightseeing by taxi",
    intro: [
      "Spend a day seeing Goa with a driver, so you can look out of the window instead of at the map.",
      "Goa has two districts, North Goa and South Goa, and each has its own feel.",
    ],
    about: [
      {
        title: "North Goa",
        paragraphs: [
          "North Goa has the busiest beaches, such as Calangute, Baga and Anjuna, and old forts such as Aguada and Chapora.",
          "Stops on our North Goa tour: [NORTH GOA STOPS]",
        ],
      },
      {
        title: "South Goa",
        paragraphs: [
          "South Goa is calmer, with long beaches such as Colva, Benaulim and Palolem.",
          "Stops on our South Goa tour: [SOUTH GOA STOPS]",
        ],
      },
    ],
    vehicleIntro: "Pick the taxi by the size of your group.",
    details: { duration: "[DURATION]", pickupAreas: "[PICKUP AREAS]", included: "[WHAT'S INCLUDED]" },
    tripType: "Sightseeing",
    faqs: [
      { question: "Can we see North and South Goa on the same day?", answer: "[CONFIRM: NORTH AND SOUTH IN ONE DAY]" },
      { question: "Are entry tickets part of the sightseeing price?", answer: "[WHAT'S INCLUDED]" },
      { question: "Can we change the stops on the day?", answer: "[CONFIRM: CHANGING STOPS]" },
    ],
  },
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
