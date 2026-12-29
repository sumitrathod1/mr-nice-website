import type { Faq } from "./faqs";

export type TaxiSlug = "sedan" | "ertiga" | "innova";

export type TaxiPageContent = {
  slug: TaxiSlug;
  vehicleId: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  suitsTitle: string;
  suits: string[];
  /** One line per trip type, written for this vehicle. */
  trips: { type: string; text: string }[];
  faqs: Faq[];
  /** Line used when this vehicle is linked from the other two pages. */
  teaser: string;
};

/*
 * Each taxi page has its own wording. Facts we do not have yet are placeholders:
 * tolls, parking, waiting and night charges. Passenger limits come from src/data/vehicles.ts. See CONTENT-TODO.md.
 */
export const TAXI_PAGES: Record<TaxiSlug, TaxiPageContent> = {
  sedan: {
    slug: "sedan",
    vehicleId: "taxi-sedan",
    name: "Sedan",
    metaTitle: "Sedan Taxi in Goa for Couples",
    metaDescription:
      "Book a sedan taxi with a driver in Goa. A good fit for couples: airport runs to Mopa or Dabolim, one-way drops and days out. Ask for a quote on WhatsApp.",
    h1: "Sedan taxi in Goa",
    intro: [
      "Our sedan is the smallest of our three taxis. It is the simple choice when there are just two of you.",
      "Your driver picks you up, so you can relax after a flight or a long day at the beach.",
    ],
    suitsTitle: "Who the sedan suits",
    suits: [
      "Couples who want a private ride without paying for space they do not need.",
      "Travellers with a normal amount of luggage. Tell us your bag count when you book.",
    ],
    trips: [
      { type: "Airport transfer", text: "A quiet ride from Mopa or Dabolim to your stay, or back for your flight." },
      { type: "One-way", text: "A drop to another part of Goa, such as a new hotel or a railway station." },
      { type: "Full day", text: "Keep the sedan and driver for the day and choose your own stops." },
      { type: "Sightseeing", text: "See beaches, forts and churches as a couple, at your own pace." },
    ],
    faqs: [
      { question: "How many people fit in the sedan?", answer: "Up to 4 passengers. For a bigger group, choose the Ertiga (up to 6) or the Innova (up to 7)." },
      { question: "Is the sedan big enough for two large suitcases?", answer: "[LUGGAGE: SEDAN]" },
      { question: "Does the sedan have air conditioning?", answer: "[AC: CONFIRM]" },
      { question: "Can I keep the sedan for a full day?", answer: "Yes. Choose \"Full day\" as the trip type in the booking form and we send you a quote." },
    ],
    teaser: "For couples and light luggage.",
  },
  ertiga: {
    slug: "ertiga",
    vehicleId: "taxi-ertiga",
    name: "Ertiga",
    metaTitle: "Ertiga Taxi in Goa for Families",
    metaDescription:
      "Hire an Ertiga taxi with a driver for your family trip in Goa: airport transfers, one-way rides, full days and sightseeing. Send your plan for a quote.",
    h1: "Ertiga taxi in Goa",
    intro: [
      "The Ertiga gives a family more room than a sedan, and someone else does the driving.",
      "Book it for the airport, for a move between hotels, or for a day out together.",
    ],
    suitsTitle: "Who the Ertiga suits",
    suits: [
      "Families travelling together, with children and their bags.",
      "Small groups of friends who would not fit in a sedan.",
    ],
    trips: [
      { type: "Airport transfer", text: "Meet the whole family at Mopa or Dabolim and ride together to your hotel." },
      { type: "One-way", text: "Moving from North to South Goa? Keep everyone and the luggage in one car." },
      { type: "Full day", text: "A family day out with stops for food, shopping and the beach." },
      { type: "Sightseeing", text: "Visit Goa's well-known spots without anyone having to drive." },
    ],
    faqs: [
      { question: "How many passengers can travel in the Ertiga?", answer: "Up to 6 passengers. For 7, choose the Innova." },
      { question: "Can you fit a child seat in the Ertiga?", answer: "[CHILD SEAT: CONFIRM]" },
      { question: "How much luggage fits with a full family on board?", answer: "[LUGGAGE: ERTIGA]" },
      { question: "Is the Ertiga a good choice for a family airport pickup?", answer: "Yes. It is the taxi we suggest for families. Send your flight details on WhatsApp for a quote." },
    ],
    teaser: "For families who need more room.",
  },
  innova: {
    slug: "innova",
    vehicleId: "taxi-innova",
    name: "Innova",
    metaTitle: "Innova Taxi in Goa for Groups with Luggage",
    metaDescription:
      "Need a bigger taxi in Goa? Book an Innova with a driver for larger groups with luggage: airport pickups, one-way trips, full days and tours.",
    h1: "Innova taxi in Goa",
    intro: [
      "The Innova is our largest taxi. Choose it when your group is big or your bags are many.",
      "One vehicle for everyone means nobody waits for a second car.",
    ],
    suitsTitle: "Who the Innova suits",
    suits: [
      "Larger groups who want to travel together.",
      "Anyone arriving with lots of luggage. Tell us what you are bringing so we can check it fits.",
    ],
    trips: [
      { type: "Airport transfer", text: "Room for the group and the luggage on the way from Mopa or Dabolim." },
      { type: "One-way", text: "A long drop across Goa with space to stretch out." },
      { type: "Full day", text: "Plan a full day for the whole group with one driver." },
      { type: "Sightseeing", text: "Tour Goa as one group instead of splitting into two cars." },
    ],
    faqs: [
      { question: "How many people can travel in the Innova?", answer: "Up to 7 passengers." },
      { question: "Is the Innova the right taxi for a lot of luggage?", answer: "Yes. It is our choice for larger groups with luggage. Tell us how many bags you have when you book." },
      { question: "Can the Innova pick us up from Mopa late at night?", answer: "[NIGHT CHARGE]" },
    ],
    teaser: "For larger groups with luggage.",
  },
};

export const TAXI_SLUGS: TaxiSlug[] = ["sedan", "ertiga", "innova"];
