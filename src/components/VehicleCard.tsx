import Image from "next/image";
import type { Vehicle } from "@/data/vehicles";
import { WhatsAppButton } from "./ContactButtons";
import { PlaceholderImage } from "./PlaceholderImage";

const SERVICE: Record<Vehicle["type"], string> = {
  car: "self_drive_car",
  bike: "bike_scooter",
  taxi: "taxi",
};

/**
 * One vehicle with its key details. Price shows "[PRICE]" until
 * pricePerDay is set in src/data/vehicles.ts.
 */
export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const price = vehicle.pricePerDay === null ? "[PRICE]" : `₹${vehicle.pricePerDay.toLocaleString("en-IN")}`;
  const details = [
    { label: "Seats", value: vehicle.seats },
    { label: "Gearbox", value: vehicle.transmission },
    { label: "Fuel", value: vehicle.fuel },
  ].filter((d) => d.value !== null && d.value !== "");

  return (
    <article className="flex flex-col rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      {vehicle.image ? (
        <Image
          src={vehicle.image}
          alt={vehicle.name}
          width={640}
          height={480}
          sizes="(min-width: 768px) 33vw, 100vw"
          className="aspect-[4/3] w-full rounded-xl object-cover"
        />
      ) : (
        <PlaceholderImage alt={vehicle.name} />
      )}
      <h3 className="mt-4 text-xl font-bold text-navy">{vehicle.name}</h3>
      <dl className="mt-2 grid grid-cols-3 gap-2 text-sm">
        {details.map((d) => (
          <div key={d.label}>
            <dt className="text-muted">{d.label}</dt>
            <dd className="font-medium">{d.value}</dd>
          </div>
        ))}
      </dl>
      {vehicle.type !== "taxi" && (
        <p className="mt-3">
          <span className="text-2xl font-bold text-navy">{price}</span>{" "}
          <span className="text-muted">per day</span>
        </p>
      )}
      <WhatsAppButton
        location="VehicleCard"
        service={SERVICE[vehicle.type]}
        vehicle={vehicle.name}
        label="Ask on WhatsApp"
        className="mt-4"
        message={whatsappMessage(vehicle)}
      />
    </article>
  );
}

function whatsappMessage(v: Vehicle) {
  return `Hello, I would like to book the ${v.name}. Is it available?`;
}
