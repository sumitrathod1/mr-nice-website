import Image from "next/image";
import Link from "next/link";
import { vehicleLabel, type Vehicle } from "@/data/vehicles";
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
 * One vehicle with its key details. Self-drive prices show "[PRICE]" until
 * pricePerDay is set in src/data/vehicles.ts. Taxis show no price (quote on WhatsApp).
 */
export function VehicleCard({
  vehicle,
  showDetailsLink = true,
  priority = false,
  sizes = GRID_SIZES,
}: {
  vehicle: Vehicle;
  showDetailsLink?: boolean;
  /** Only for the first image on screen: loads it eagerly with high fetch priority. */
  priority?: boolean;
  sizes?: string;
}) {
  const image = vehicle.image;
  const label = vehicleLabel(vehicle);
  const price = vehicle.pricePerDay === null ? "[PRICE]" : `₹${vehicle.pricePerDay.toLocaleString("en-IN")}`;
  const details = [
    { label: "Seats", value: vehicle.seats },
    { label: "Gearbox", value: vehicle.transmission },
    { label: "Fuel", value: vehicle.fuel },
  ].filter((d) => d.value !== null && d.value !== "");
  const message =
    vehicle.type === "taxi"
      ? `Hello, I would like a quote for the ${vehicle.name} taxi.`
      : `Hello, I would like to rent a ${vehicle.name.toLowerCase()}. Is one free on my dates?`;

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
          {image.representative && (
            <span className="absolute bottom-2 left-2 rounded bg-black/75 px-2 py-0.5 text-xs font-medium text-white">
              Representative image
            </span>
          )}
        </div>
      ) : (
        <PlaceholderImage alt={label} aspect="aspect-[4/3]" />
      )}
      <h3 className="mt-4 text-xl font-bold text-navy">
        {label}
        {vehicle.type === "taxi" && <span className="sr-only"> taxi</span>}
      </h3>
      <dl className="mt-2 grid grid-cols-3 gap-2 text-sm">
        {details.map((d) => (
          <div key={d.label}>
            <dt className="text-muted">{d.label}</dt>
            <dd className="font-medium">{d.value}</dd>
          </div>
        ))}
      </dl>
      {vehicle.type === "taxi" ? (
        <p className="mt-3 text-muted">Fare: quote on WhatsApp</p>
      ) : (
        <p className="mt-3">
          <span className="text-2xl font-bold text-navy">{price}</span> <span className="text-muted">per day</span>
        </p>
      )}
      <div className="mt-auto flex flex-col gap-2 pt-4">
        <WhatsAppButton
          location="VehicleCard"
          service={SERVICE[vehicle.type]}
          vehicle={vehicle.name}
          label={vehicle.type === "taxi" ? "Get a quote" : "Ask on WhatsApp"}
          message={message}
        />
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
