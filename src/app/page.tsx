import Link from "next/link";
import type { ReactNode } from "react";
import { BookingForm } from "@/components/BookingForm";
import { CallButton, WhatsAppButton } from "@/components/ContactButtons";
import { FAQ } from "@/components/FAQ";
import { CarIcon, ClockIcon, PhoneIcon, PinIcon, PlaneIcon, ScooterIcon, TaxiIcon } from "@/components/Icons";
import { BulletBox, Steps } from "@/components/PageBlocks";
import { Photo } from "@/components/Photo";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { AIRPORT_SELF_DRIVE_DELIVERY, BUSINESS, PAYMENT_TEXT, TAXI_ENABLED } from "@/config/site";
import { HOME_FAQS } from "@/data/faqs";
import { PHOTOS, type SitePhoto } from "@/data/photos";
import { findVehicle } from "@/data/vehicles";
import { mapsHref, telHref, trackAttrs } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

function homeDescription(): string {
  if (AIRPORT_SELF_DRIVE_DELIVERY) {
    return TAXI_ENABLED
      ? `Self-drive cars, bikes and scooters from Nerul, Goa, with delivery at Mopa and Dabolim airports. Taxis too. Book on WhatsApp. ${BUSINESS.hours}.`
      : `Self-drive cars, bikes and scooters from Nerul, Goa, with delivery at Mopa and Dabolim airports. Book on WhatsApp. ${BUSINESS.hours}.`;
  }
  return TAXI_ENABLED
    ? `Rent a self-drive car, bike or scooter from our shop in Nerul, Goa, or book a taxi and airport transfer. Book on WhatsApp. ${BUSINESS.hours}.`
    : `Rent a self-drive car, bike or scooter from our shop in Nerul, Goa. Book on WhatsApp or call us. ${BUSINESS.hours}.`;
}

export const metadata = pageMetadata({
  title: TAXI_ENABLED ? "Self-Drive Car, Bike & Taxi in Nerul, Goa" : "Self-Drive Car & Bike Rental in Nerul, Goa",
  description: homeDescription(),
  path: "/",
});

const H1 = TAXI_ENABLED
  ? "Self-drive car & bike rental and taxi in Nerul, Goa"
  : "Self-drive car & bike rental in Nerul, Goa";

type HomeService = { title: string; description: string; href: string; linkLabel: string; icon: ReactNode; photo?: SitePhoto | null };

/** Card photos come from the vehicle categories in src/data/vehicles.ts (self-drive photos only on self-drive cards). */
const photoOf = (id: string) => findVehicle(id)?.image ?? null;

function airportService(): HomeService | null {
  if (AIRPORT_SELF_DRIVE_DELIVERY) {
    return {
      title: "Airport pickup",
      description: TAXI_ENABLED
        ? "Get your self-drive vehicle at Mopa or Dabolim airport, or take a taxi from the terminal."
        : "Get your self-drive vehicle at Mopa or Dabolim airport.",
      href: "/airport-pickup-goa/",
      linkLabel: "Airport pickup",
      icon: <PlaneIcon />,
    };
  }
  if (!TAXI_ENABLED) return null;
  return {
    title: "Airport taxi",
    description: "Taxi transfers to and from Mopa and Dabolim airports.",
    href: "/airport-pickup-goa/",
    linkLabel: "Airport transfers",
    icon: <PlaneIcon />,
  };
}

const SERVICES: HomeService[] = [
  {
    title: "Self-drive cars",
    description: "Drive yourself around Goa. Choose a car and tell us your dates.",
    href: "/self-drive-car-rental-goa/",
    linkLabel: "See self-drive cars",
    icon: <CarIcon />,
    photo: photoOf("car-mahindra-thar-convertible"),
  },
  {
    title: "Bikes & scooters",
    description: "A scooter or bike for quick trips around Goa.",
    href: "/bike-rental-goa/",
    linkLabel: "See bikes and scooters",
    icon: <ScooterIcon />,
    photo: photoOf("bike-royal-enfield"),
  },
  ...(TAXI_ENABLED
    ? [
        {
          title: "Taxi",
          description: "A car with a driver for one-way trips, full days or sightseeing.",
          href: "/taxi-service-goa/",
          linkLabel: "See taxi service",
          icon: <TaxiIcon />,
          photo: photoOf("taxi-ertiga"),
        },
      ]
    : []),
  ...[airportService()].filter((s): s is HomeService => s !== null),
];

/** Without a hero photo, the first service-card photo is the first image on screen. */
const FIRST_PHOTO_HREF = SERVICES.find((s) => s.photo)?.href;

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
    text: AIRPORT_SELF_DRIVE_DELIVERY
      ? "Collect it at our shop in Nerul or at the airport. Then enjoy Goa."
      : "Collect it at our shop in Nerul. Then enjoy Goa.",
  },
];

export default function HomePage() {
  const hero = PHOTOS.hero;
  const shop = PHOTOS.shopFront;
  return (
    <>
      {/* Hero: the photo only renders once a real one is set in src/data/photos.ts */}
      <section className={`container-page grid items-center gap-6 py-8 md:py-12 ${hero ? "md:grid-cols-2 md:gap-10" : ""}`}>
        <div className={hero ? undefined : "max-w-3xl"}>
          <h1 className="text-3xl font-extrabold leading-tight text-navy sm:text-4xl md:text-5xl">{H1}</h1>
          <p className="mt-4 text-lg">Book on WhatsApp or call us. We are {BUSINESS.hours.toLowerCase()}.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton location="Hero" label="Book on WhatsApp" />
            <CallButton location="Hero" label={`Call ${BUSINESS.phoneDisplay}`} />
          </div>
        </div>
        {hero && <Photo photo={hero} priority />}
      </section>

      {/* Services */}
      <section id="services" aria-labelledby="services-title" className="container-page py-6">
        <SectionHeading id="services-title" title="Our services" />
        <div className={`grid gap-4 sm:grid-cols-2 ${SERVICES.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {SERVICES.map((s) => (
            <ServiceCard key={s.href} {...s} priority={!hero && s.href === FIRST_PHOTO_HREF} />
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
        <Steps steps={STEPS} />
      </section>

      {/* Documents */}
      <section id="documents" aria-labelledby="docs-title" className="container-page py-8">
        <SectionHeading id="docs-title" title="Documents needed" intro="Bring these when you collect a self-drive car, bike or scooter." />
        <div className="max-w-3xl">
          <BulletBox>
            <li>Your driving licence for the type of vehicle you rent. We need to see the original.</li>
            <li>One government photo ID. We ask for a masked Aadhaar.</li>
          </BulletBox>
          <p className="mt-3">
            Payment is by {PAYMENT_TEXT}. See all the rules in our{" "}
            <Link href="/rental-terms/" className="font-semibold text-navy underline">
              rental terms
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Location */}
      <section id="location" aria-labelledby="location-title" className="container-page py-8">
        <SectionHeading id="location-title" title="Find us in Nerul" />
        <div className={`grid gap-6 ${shop ? "md:grid-cols-2" : "max-w-xl"}`}>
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
          {shop && <Photo photo={shop} />}
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="container-page py-8">
        <SectionHeading id="faq-title" title="Questions and answers" />
        <div className="max-w-3xl">
          <FAQ items={HOME_FAQS} />
          <p className="mt-4">
            <Link href="/faq/" className="font-semibold text-navy underline">
              See all questions
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
