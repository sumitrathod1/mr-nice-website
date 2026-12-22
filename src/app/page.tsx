import { BookingForm } from "@/components/BookingForm";
import { CallButton, WhatsAppButton } from "@/components/ContactButtons";
import { FAQ } from "@/components/FAQ";
import { ClockIcon, PhoneIcon, PinIcon } from "@/components/Icons";
import { PlaceholderImage } from "@/components/PlaceholderImage";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { BUSINESS, TAXI_ENABLED } from "@/config/site";
import { HOME_FAQS } from "@/data/faqs";
import { mapsHref, telHref, trackAttrs, whatsappHref } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: TAXI_ENABLED ? "Self-Drive Car, Bike & Taxi in Nerul, Goa" : "Self-Drive Car & Bike Rental in Nerul, Goa",
  description: TAXI_ENABLED
    ? `Rent a self-drive car, bike or scooter in Nerul, Goa, or book a taxi. Pickup at Mopa and Dabolim airports. Book on WhatsApp. ${BUSINESS.hours}.`
    : `Rent a self-drive car, bike or scooter in Nerul, Goa. Pickup at our shop, your hotel or Mopa and Dabolim airports. Book on WhatsApp. ${BUSINESS.hours}.`,
  path: "/",
});

const H1 = TAXI_ENABLED
  ? "Self-drive car & bike rental and taxi in Nerul, Goa"
  : "Self-drive car & bike rental in Nerul, Goa";

const SERVICES = [
  {
    service: "self_drive_car",
    title: "Self-drive cars",
    description: "Drive yourself around Goa. Choose a car and tell us your dates.",
    message: "Hello, I want to rent a self-drive car.",
  },
  {
    service: "bike_scooter",
    title: "Bikes & scooters",
    description: "Rent a bike or scooter for easy trips around Goa.",
    message: "Hello, I want to rent a bike or scooter.",
  },
  ...(TAXI_ENABLED
    ? [
        {
          service: "taxi",
          title: "Taxi",
          description: "Book a car with a driver for airport transfers, one-way trips, full days or sightseeing.",
          message: "Hello, I want to book a taxi.",
        },
      ]
    : []),
  {
    service: "airport_pickup",
    title: "Airport pickup",
    description: TAXI_ENABLED
      ? "Collect your vehicle at Mopa or Dabolim airport, or book a taxi from the airport."
      : "Collect your vehicle at Mopa or Dabolim airport.",
    message: "Hello, I want an airport pickup.",
  },
];

const STEPS = [
  {
    title: "Send details on WhatsApp",
    text: "Use the form above or message us. Tell us the vehicle, dates and pickup place.",
  },
  {
    title: "Confirm & show documents",
    text: "We confirm the vehicle and the price. Show the documents listed below.",
  },
  {
    title: "Pick up your vehicle",
    text: "Collect it at our shop, the airport or your hotel. Then enjoy Goa.",
  },
];

const DOCUMENTS = ["[DOCUMENTS: item 1]", "[DOCUMENTS: item 2]", "[DOCUMENTS: item 3]"];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="container-page grid items-center gap-6 py-8 md:grid-cols-2 md:gap-10 md:py-14">
        <div>
          <h1 className="text-3xl font-extrabold leading-tight text-navy sm:text-4xl md:text-5xl">{H1}</h1>
          <p className="mt-4 text-lg">
            Book on WhatsApp or call us. We are {BUSINESS.hours.toLowerCase()}.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton location="Hero" label="Book on WhatsApp" />
            <CallButton location="Hero" label={`Call ${BUSINESS.phoneDisplay}`} />
          </div>
        </div>
        <PlaceholderImage alt={`Vehicles at ${BUSINESS.name} in Nerul`} />
      </section>

      {/* Services */}
      <section id="services" aria-labelledby="services-title" className="container-page py-8">
        <SectionHeading id="services-title" title="Our services" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <ServiceCard
              key={s.service}
              title={s.title}
              description={s.description}
              service={s.service}
              cta={{ href: whatsappHref(s.message), label: "Ask on WhatsApp", track: "whatsapp_click" }}
            />
          ))}
        </div>
      </section>

      {/* Booking form */}
      <section id="book" aria-labelledby="book-title" className="container-page py-8">
        <SectionHeading
          id="book-title"
          title="Send a booking request"
          intro="Fill in the form. It opens WhatsApp with your details, ready to send."
        />
        <div className="max-w-3xl">
          <BookingForm />
        </div>
      </section>

      {/* How it works */}
      <section aria-labelledby="how-title" className="container-page py-8">
        <SectionHeading id="how-title" title="How it works" />
        <ol className="grid gap-4 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title} className="rounded-xl border border-gray-200 bg-white p-5">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-plate text-lg font-bold text-navy"
              >
                {i + 1}
              </span>
              <h3 className="mt-3 text-lg font-bold text-navy">{step.title}</h3>
              <p className="mt-1">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Documents */}
      <section aria-labelledby="docs-title" className="container-page py-8">
        <SectionHeading id="docs-title" title="Documents needed" intro="Please bring these when you pick up a self-drive vehicle." />
        <ul className="list-disc space-y-1 rounded-xl border border-gray-200 bg-white p-5 pl-10">
          {DOCUMENTS.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </section>

      {/* Location */}
      <section id="location" aria-labelledby="location-title" className="container-page py-8">
        <SectionHeading id="location-title" title="Find us in Nerul" />
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-lg font-bold text-navy">{BUSINESS.name}</p>
            <ul className="mt-3 space-y-3">
              <li className="flex gap-3">
                <PinIcon className="mt-1 h-5 w-5 shrink-0 text-navy" />
                <address className="not-italic">
                  {BUSINESS.streetAddress}
                  <br />
                  {BUSINESS.locality}, {BUSINESS.region} {BUSINESS.postalCode}
                </address>
              </li>
              <li className="flex gap-3">
                <ClockIcon className="mt-1 h-5 w-5 shrink-0 text-navy" />
                <span>{BUSINESS.hours}</span>
              </li>
              <li className="flex gap-3">
                <PhoneIcon className="mt-1 h-5 w-5 shrink-0 text-navy" />
                <a href={telHref} className="underline" {...trackAttrs("call_click", "Location")}>
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
            </ul>
            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-12 items-center justify-center rounded-lg bg-navy px-5 py-3 font-semibold text-white hover:bg-navy/90"
            >
              Open in Google Maps
            </a>
          </div>
          <PlaceholderImage alt={`Shop front of ${BUSINESS.name}`} />
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="container-page py-8">
        <SectionHeading id="faq-title" title="Questions and answers" />
        <FAQ items={HOME_FAQS} />
      </section>
    </>
  );
}
