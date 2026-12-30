import { AIRPORT_SELF_DRIVE_DELIVERY, BUSINESS, PAYMENT_TEXT, TAXI_ENABLED } from "@/config/site";

export type Faq = { question: string; answer: string };
export type FaqGroup = { id: string; title: string; items: Faq[] };

/*
 * General FAQs, grouped. Shown on /faq/ and on the matching service page.
 * Answers in [BRACKETS] are placeholders: they are shown on the page but left
 * out of the FAQPage schema until real text replaces them.
 * Page-specific FAQs (taxi vehicles, trips, airport) live in their own data files.
 */

/*
 * No prices, fares or deposit amounts are shown at launch (owner's decision).
 * Rates and the deposit amount are given on call or WhatsApp.
 */
const RATES_ANSWER = "Rates depend on the vehicle, your dates and the season. Ask on WhatsApp or call us for the current rate.";
const DEPOSIT_ANSWER =
  "Yes. A refundable security deposit is required for every self-drive rental. We tell you the amount on call or WhatsApp before you book, and it is returned when the vehicle comes back and is checked.";
/** Self-drive rules from the owner, shared by the FAQs and /rental-terms/. */
export const FUEL_POLICY = "Each vehicle is handed over with ₹500 worth of fuel. Please return it with at least the same amount of fuel.";
export const DAMAGE_POLICY =
  "If the vehicle is damaged during your rental, you pay the repair cost as estimated by the authorised showroom/service centre.";
export const FINES_POLICY =
  "All traffic fines and challans issued during your rental are paid by you, for example over-speeding, not wearing a seat belt or helmet, and jumping a signal. Please follow Goa traffic rules.";
export const MIN_AGE_POLICY =
  "You must be old enough under Indian law to drive the vehicle, and hold a valid driving licence for that vehicle type (car or two-wheeler).";
export const AREA_LIMITS_POLICY = "Vehicles may be used anywhere within Goa only. They may not be taken outside Goa.";
/** Shown wherever a taxi fare would be. */
export const TAXI_FARE_TEXT = "Fares depend on the trip. Send your pickup, drop and date on WhatsApp for a quote.";

export const SELF_DRIVE_FAQS: Faq[] = [
  {
    question: "What do I need to rent a self-drive car?",
    answer:
      "Your original driving licence for cars and one government photo ID. For ID we ask for a masked Aadhaar.",
  },
  {
    question: "Is there a kilometre limit on self-drive cars?",
    answer: "No kilometre limit. You can drive anywhere within Goa.",
  },
  {
    question: "How much does it cost?",
    answer: RATES_ANSWER,
  },
  {
    question: "Is there a deposit?",
    answer: DEPOSIT_ANSWER,
  },
  {
    question: "Should I return the car with a full tank?",
    answer: FUEL_POLICY,
  },
  {
    question: "How old do I need to be to rent a car?",
    answer: MIN_AGE_POLICY,
  },
  ...(AIRPORT_SELF_DRIVE_DELIVERY
    ? [
        {
          question: "Can I collect the car at Mopa or Dabolim airport?",
          answer: "[AIRPORT DELIVERY CHARGE]",
        },
      ]
    : []),
];

export const BIKE_FAQS: Faq[] = [
  {
    question: "Which licence do I need for a scooter or bike?",
    answer:
      "A driving licence that covers two-wheelers, shown in original. A geared bike needs a licence for motorcycles with gear (MCWG). You also need one government photo ID, such as a masked Aadhaar.",
  },
  {
    question: "Do you give helmets with the scooter or bike?",
    answer: "[HELMETS: CONFIRM]",
  },
  {
    question: "Can I ride as far as I like?",
    answer: `Yes, there is no kilometre limit. ${AREA_LIMITS_POLICY}`,
  },
  {
    question: "How much does a scooter or bike cost?",
    answer: RATES_ANSWER,
  },
  {
    question: "Is there a deposit for a scooter or bike?",
    answer: DEPOSIT_ANSWER,
  },
];

export const TAXI_FAQS: Faq[] = [
  {
    question: "How much does a taxi cost?",
    answer: TAXI_FARE_TEXT,
  },
  {
    question: "Which airports do you cover?",
    answer: "Both Goa airports: Mopa (Manohar International Airport) and Dabolim (Goa International Airport).",
  },
  {
    question: "Which taxi should I choose?",
    answer: "The Sedan suits couples. The Ertiga suits families. The Innova suits larger groups with luggage.",
  },
  {
    question: "Are tolls and parking included in the fare?",
    answer: "Tolls: [TOLLS]. Parking: [PARKING].",
  },
  {
    question: "Can I book a taxi late at night?",
    answer: `We are ${BUSINESS.hours.toLowerCase()}. Night charge: [NIGHT CHARGE].`,
  },
];

export const BOOKING_FAQS: Faq[] = [
  {
    question: "How do I book?",
    answer:
      "Fill in the booking form on this site or message us on WhatsApp. Tell us the vehicle, the dates and the pickup place. We confirm the booking on WhatsApp.",
  },
  {
    question: "How can I pay?",
    answer: `You can pay in ${PAYMENT_TEXT}.`,
  },
  {
    question: "When do I pay?",
    answer: "[PAYMENT TIMING]",
  },
  {
    question: "Can I cancel my booking?",
    answer: "[CANCELLATION RULES]",
  },
  {
    question: "What are your opening hours?",
    answer: `We are ${BUSINESS.hours.toLowerCase()}, every day of the week.`,
  },
];

export const FAQ_GROUPS: FaqGroup[] = [
  { id: "self-drive", title: "Self-drive cars", items: SELF_DRIVE_FAQS },
  { id: "bikes", title: "Bikes and scooters", items: BIKE_FAQS },
  ...(TAXI_ENABLED ? [{ id: "taxi", title: "Taxi", items: TAXI_FAQS }] : []),
  { id: "booking", title: "Booking and payment", items: BOOKING_FAQS },
];

/** A short selection for the home page. The full list is on /faq/. */
export const HOME_FAQS: Faq[] = [
  SELF_DRIVE_FAQS[0],
  SELF_DRIVE_FAQS[1],
  SELF_DRIVE_FAQS[2],
  BIKE_FAQS[1],
  ...(TAXI_ENABLED ? [TAXI_FAQS[0]] : []),
  BOOKING_FAQS[1],
];
