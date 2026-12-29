import Image from "next/image";
import Link from "next/link";
import { BIKE_CATEGORIES, taxiCapacity, vehicleLabel, type Vehicle } from "@/data/vehicles";
import { WhatsAppButton } from "./ContactButtons";
import { PlaceholderImage } from "./PlaceholderImage";

const SERVICE: Record<Vehicle["type"], string> = {
  car: "self_drive_car",
  bike: "bike_scooter",
  taxi: "taxi",
};

/** Image widths: grid of 1 / 2 / 3 columns inside the 1120px container, minus card padding. */
const GRID_SIZES = "(min-width: 1120px) 320px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, calc(100vw - 64px)";

/**
 * One vehicle with its key details. No prices at launch: a self-drive price shows only
 * when pricePerDay is set in src/data/vehicles.ts; until then the card offers
 * "Rates on WhatsApp". Taxis never show a fare (quote on WhatsApp).
 */
export function VehicleCard({
  vehicle,
  showDetailsLink = true,
  priority = false,
  sizes = GRID_SIZES,
  bookHref,
  headingLevel = "h3",
}: {
  vehicle: Vehicle;
  showDetailsLink?: boolean;
  /** Only for the first image on screen: loads it eagerly with high fetch priority. */
  priority?: boolean;
  sizes?: string;
  /**
   * Adds a "Book" link: "#book" on a page with the booking form (the form selects this
   * vehicle on click), or the car page URL with ?vehicle=<id>#book from other pages.
   */
  bookHref?: string;
  headingLevel?: "h3" | "h4";
}) {
  const Heading = headingLevel;
  const image = vehicle.image;
  const label = vehicleLabel(vehicle);
  const isTaxi = vehicle.type === "taxi";
  const price = isTaxi || vehicle.pricePerDay === null ? null : `₹${vehicle.pricePerDay.toLocaleString("en-IN")}`;
  const capacity = taxiCapacity(vehicle);
  const bikeType = vehicle.type === "bike" ? BIKE_CATEGORIES.find((c) => c.id === vehicle.category)?.singular : undefined;
  // Taxis show their passenger limit as a sentence instead; null/empty details are hidden.
  const details = [
    { label: "Type", value: bikeType ?? null },
    { label: "Seats", value: isTaxi ? null : vehicle.seats },
    { label: "Gearbox", value: vehicle.transmission },
    { label: "Fuel", value: vehicle.fuel },
  ].filter((d) => d.value !== null && d.value !== "");
  const message = isTaxi
    ? `Hello, I would like a quote for the ${vehicle.name} taxi. Pickup: , Drop: , Date: `
    : price === null
      ? `Hi, please share the rate for ${vehicle.name}, dates: `
      : `Hello, I would like to rent the ${vehicle.name}. Is it free on my dates?`;

  return (
    <article className="flex flex-col rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      {image ? (
        <div className="relative">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes={sizes}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            // Tall photos (scooters) are shown whole instead of cropped to a strip.
            className={`aspect-[4/3] w-full rounded-xl ${image.height > image.width ? "bg-page object-contain" : "object-cover"}`}
          />
          {(vehicle.imageIsAI || image.representative) && (
            <span className="absolute bottom-2 left-2 rounded bg-black/75 px-2 py-0.5 text-xs font-medium text-white">
              Representative image
            </span>
          )}
        </div>
      ) : (
        <PlaceholderImage alt={label} aspect="aspect-[4/3]" />
      )}
      <Heading className="mt-4 text-xl font-bold text-navy">
        {label}
        {vehicle.type === "taxi" && <span className="sr-only"> taxi</span>}
      </Heading>
      {details.length > 0 && (
      <dl className="mt-2 grid grid-cols-3 gap-2 text-sm">
        {details.map((d) => (
          <div key={d.label}>
            <dt className="text-muted">{d.label}</dt>
            <dd className="font-medium">{d.value}</dd>
          </div>
        ))}
      </dl>
      )}
      {isTaxi ? (
        <>
          {capacity !== null && <p className="mt-2 font-medium">Up to {capacity} passengers</p>}
          <p className="mt-3 text-muted">Fares depend on the trip.</p>
        </>
      ) : (
        price !== null && (
          <p className="mt-3">
            <span className="text-2xl font-bold text-navy">{price}</span> <span className="text-muted">per day</span>
          </p>
        )
      )}
      <div className="mt-auto flex flex-col gap-2 pt-4">
        <WhatsAppButton
          location="VehicleCard"
          service={SERVICE[vehicle.type]}
          vehicle={vehicle.name}
          label={isTaxi ? "Get a quote" : price === null ? "Rates on WhatsApp" : "Ask on WhatsApp"}
          message={message}
        />
        {bookHref && (
          <a
            href={bookHref}
            data-book-vehicle={vehicle.id}
            className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-navy px-5 py-3 text-base font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
          >
            Book<span className="sr-only"> the {vehicle.name}</span>
          </a>
        )}
        {showDetailsLink && vehicle.page && (
          <Link href={vehicle.page} className="text-center font-semibold text-navy underline underline-offset-4">
            {vehicle.name} details
          </Link>
        )}
      </div>
    </article>
  );
}

export function VehicleGrid({
  vehicles,
  showDetailsLink,
  priorityFirstImage = false,
}: {
  vehicles: Vehicle[];
  showDetailsLink?: boolean;
  /** Set when this grid holds the first image on the page. */
  priorityFirstImage?: boolean;
}) {
  const firstWithImage = priorityFirstImage ? vehicles.find((v) => v.image)?.id : undefined;
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {vehicles.map((v) => (
        <VehicleCard key={v.id} vehicle={v} showDetailsLink={showDetailsLink} priority={v.id === firstWithImage} />
      ))}
    </div>
  );
}
