import type { TripSlug } from "@/config/trips";
import { taxiCapacityList } from "./vehicles";
import type { Faq } from "./faqs";

export type TourSlug = Extract<TripSlug, "north-goa-tour" | "south-goa-tour">;

export type TourPageContent = {
  slug: TourSlug;
  /** Without the brand; the full title must stay ≤ 60 characters. */
  metaTitle: string;
  /** ≤ 155 characters. */
  metaDescription: string;
  h1: string;
  /** Name used in WhatsApp messages and the booking form, e.g. "North Goa sightseeing tour". */
  tourName: string;
  intro: string[];
  pickupDrop: string;
  /** Owner's text, used as is. "Name: description" (the name is shown in bold). */
  stops: string[];
  notIncluded: string[];
  /** Taxi in vehicles.ts whose real photo is shown on the page. */
  photoVehicleId: string;
  faqs: Faq[];
};

/** Shared by both tours (owner's text). */
export const TOUR_TIMING = "about 10 AM to 6 PM";

/** Pickup and drop for both tours, as given by the owner. */
const TOUR_PICKUP_DROP =
  "Pickup: from your hotel or stay in North Goa (near Candolim, Calangute, Baga, Anjuna, Vagator and nearby). Drop back at your hotel or anywhere in North Goa.";

const INTRO_VEHICLES = `Choose a vehicle by group size: ${taxiCapacityList()}.`;

/*
 * Sightseeing tours by taxi with a driver. Stops, pickup and "not included" are the owner's
 * text, used as is. No prices and no times per stop.
 */
export const TOUR_PAGES: Record<TourSlug, TourPageContent> = {
  "north-goa-tour": {
    slug: "north-goa-tour",
    metaTitle: "North Goa Sightseeing Tour by Taxi",
    metaDescription:
      "Private North Goa day tour by taxi with a driver: Fort Aguada, Candolim, Calangute, Baga, Anjuna, Chapora Fort and Vagator. Get a quote on WhatsApp.",
    h1: "North Goa sightseeing tour by taxi",
    tourName: "North Goa sightseeing tour",
    intro: [
      "A private day tour of North Goa's forts and beaches in our taxi, with a driver, just for your group.",
      INTRO_VEHICLES,
    ],
    pickupDrop:
      TOUR_PICKUP_DROP,
    stops: [
      "Dolphin trip (optional): a short boat ride out to sea to look for dolphins. Boat ticket paid separately on the spot.",
      "Fort Aguada: a Portuguese fort finished in 1612, with an old lighthouse and wide views over the sea.",
      "Candolim Beach: a quieter, calmer beach than its busy neighbours.",
      "Calangute: Goa's best-known beach, with a busy market street and shacks. Snow Park nearby is optional, with its own ticket.",
      "Baga Beach: walk along the beach; water sports are available at extra cost.",
      "Lunch: at a beach shack of your choice (paid by you).",
      "Anjuna Beach: rocky shore and cliffs; the flea market runs on Wednesdays in season.",
      "Chapora Fort: hilltop fort ruins with views over Vagator and the sea.",
      "Vagator Beach: view the beach from the cliffs above.",
    ],
    notIncluded: ["Food", "Boat ride", "Snow Park and water sports tickets", "[CONFIRM: tolls/parking]"],
    photoVehicleId: "taxi-ertiga",
    faqs: [
      {
        question: "Is the dolphin trip part of the North Goa tour?",
        answer: "It is optional. If you want to go, the boat ticket is paid separately on the spot.",
      },
      {
        question: "Where do you pick us up for the North Goa tour?",
        answer:
          "From your hotel or stay in North Goa, near Candolim, Calangute, Baga, Anjuna, Vagator and nearby. At the end of the day we drop you back at your hotel or anywhere in North Goa.",
      },
      {
        question: "When is the Anjuna flea market open?",
        answer: "The flea market at Anjuna runs on Wednesdays in season.",
      },
    ],
  },
  "south-goa-tour": {
    slug: "south-goa-tour",
    metaTitle: "South Goa Sightseeing Tour by Taxi",
    metaDescription:
      "Private day tour by taxi with a driver: Old Goa churches, Mangueshi Temple, a spice plantation, Panjim, Dona Paula and Miramar. Get a quote on WhatsApp.",
    h1: "South Goa sightseeing tour by taxi",
    tourName: "South Goa sightseeing tour",
    intro: [
      "A private day tour of Old Goa's churches, a temple, a spice plantation and Panjim in our taxi, with a driver, just for your group.",
      INTRO_VEHICLES,
    ],
    pickupDrop:
      TOUR_PICKUP_DROP,
    stops: [
      "Basilica of Bom Jesus (Old Goa): a UNESCO World Heritage church from 1605 that holds the remains of St. Francis Xavier.",
      "Se Cathedral and Church of St. Cajetan: two large Old Goa churches; the Se Cathedral is home to the Golden Bell, and St. Cajetan's design is modelled on St. Peter's in Rome.",
      "Mangueshi Temple: a well-known temple to Lord Shiva with a lamp tower and temple tank.",
      "Spice plantation: guided walk past pepper, cardamom, vanilla and nutmeg plants; a Goan thali lunch is available there at extra cost.",
      "Lunch: at the plantation or a nearby restaurant (paid by you).",
      "Our Lady of the Immaculate Conception Church, Panjim: the white church above the old city, with the Latin Quarter streets close by.",
      "Dona Paula viewpoint: a headland looking out where the Zuari and Mandovi rivers meet the sea.",
      "Miramar Beach: Panjim's city beach on the Mandovi estuary, good in the evening.",
      "Mandovi river cruise (optional): an evening boat cruise; ticket paid separately.",
    ],
    notIncluded: ["Food", "Spice plantation entry", "River cruise ticket", "[CONFIRM: tolls/parking]"],
    photoVehicleId: "taxi-innova",
    faqs: [
      {
        question: "Can you pick us up in North Goa for the South Goa tour?",
        answer:
          "Yes. Pickup is from your hotel or stay in North Goa, near Candolim, Calangute, Baga, Anjuna, Vagator and nearby. We drop you back at your hotel or anywhere in North Goa.",
      },
      {
        question: "Is lunch at the spice plantation included?",
        answer:
          "No. A Goan thali lunch is available at the plantation at extra cost, and the plantation entry is paid separately. You can also eat at a nearby restaurant.",
      },
      {
        question: "Is the Mandovi river cruise part of the South Goa tour?",
        answer: "It is optional. The evening cruise ticket is paid separately.",
      },
    ],
  },
};
