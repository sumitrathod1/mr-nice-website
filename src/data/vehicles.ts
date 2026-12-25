import type { SitePhoto } from "./photos";

export type VehicleType = "car" | "bike" | "taxi";

export type Vehicle = {
  id: string;
  type: VehicleType;
  /** Category or model name. */
  name: string;
  /** true = the owner has not confirmed this category yet; shown with "[CONFIRM]". */
  confirm: boolean;
  /** Number of seats, or a placeholder string until confirmed. */
  seats: number | string;
  transmission: string | null;
  fuel: string | null;
  /** Price per day in INR. Keep null until the owner confirms prices. Not used for taxis. */
  pricePerDay: number | null;
  /**
   * Real photo for this category (file in /public/photos), with its pixel size and
   * plain alt text. Keep null until a real photo exists; a placeholder shows instead.
   * Set `representative: true` only if it is not this business's own vehicle.
   */
  image: SitePhoto | null;
  /** Detail page, if the vehicle has one. */
  page?: string;
};

/**
 * Vehicle categories (no model names for now, as requested).
 * Photos: taxi photos (file names with "taxi") are used on taxi cards only, never on
 * self-drive cards. Do not use ertiga-taxi-white-angle on taxi cards: it shows a
 * self-drive plate.
 * Every "[...]" value and every `confirm: true` needs the owner's answer.
 * See CONTENT-TODO.md.
 */
export const VEHICLES: Vehicle[] = [
  // Self-drive cars
  { id: "car-hatchback", type: "car", name: "Hatchback", confirm: true, seats: "[SEATS]", transmission: "[TRANSMISSION]", fuel: "[FUEL]", pricePerDay: null,
    image: { src: "/photos/mini-cooper-s-yellow-angle.webp", width: 960, height: 960, alt: "Yellow MINI hatchback available for self-drive rental in Goa" } },
  { id: "car-sedan", type: "car", name: "Sedan", confirm: true, seats: "[SEATS]", transmission: "[TRANSMISSION]", fuel: "[FUEL]", pricePerDay: null, image: null },
  { id: "car-suv", type: "car", name: "SUV", confirm: true, seats: "[SEATS]", transmission: "[TRANSMISSION]", fuel: "[FUEL]", pricePerDay: null,
    image: { src: "/photos/fortuner-white-side.webp", width: 960, height: 640, alt: "Toyota Fortuner available for self-drive rental in Goa" } },
  { id: "car-7-seater", type: "car", name: "7-seater", confirm: true, seats: 7, transmission: "[TRANSMISSION]", fuel: "[FUEL]", pricePerDay: null, image: null },

  // Two-wheelers
  { id: "bike-scooter", type: "bike", name: "Scooter", confirm: true, seats: "[SEATS]", transmission: "[TRANSMISSION]", fuel: "[FUEL]", pricePerDay: null,
    image: { src: "/photos/yamaha-scooter-red-front.webp", width: 591, height: 1182, alt: "Red Yamaha scooter available for rental in Goa" } },
  { id: "bike-bike", type: "bike", name: "Bike", confirm: true, seats: "[SEATS]", transmission: "[TRANSMISSION]", fuel: "[FUEL]", pricePerDay: null,
    image: { src: "/photos/royal-enfield-classic-red-side.webp", width: 720, height: 430, alt: "Royal Enfield motorbike available for rental in Goa" } },

  // Taxis (with driver)
  { id: "taxi-sedan", type: "taxi", name: "Sedan", confirm: false, seats: "[SEATS]", transmission: null, fuel: null, pricePerDay: null, image: null, page: "/taxi-service-goa/sedan/" },
  { id: "taxi-ertiga", type: "taxi", name: "Ertiga", confirm: false, seats: "[SEATS]", transmission: null, fuel: null, pricePerDay: null, page: "/taxi-service-goa/ertiga/",
    image: { src: "/photos/ertiga-taxi-garland-front.webp", width: 960, height: 960, alt: "White Ertiga taxi with a flower garland in Goa" } },
  { id: "taxi-innova", type: "taxi", name: "Innova", confirm: false, seats: "[SEATS]", transmission: null, fuel: null, pricePerDay: null, page: "/taxi-service-goa/innova/",
    image: { src: "/photos/innova-crysta-taxi-front.webp", width: 720, height: 720, alt: "White Toyota Innova Crysta taxi in Goa" } },
];

export function vehiclesByType(type: VehicleType): Vehicle[] {
  return VEHICLES.filter((v) => v.type === type);
}

export function findVehicle(id: string | undefined): Vehicle | undefined {
  return id ? VEHICLES.find((v) => v.id === id) : undefined;
}

/** Name as shown on the site: unconfirmed categories carry a visible "[CONFIRM]". */
export function vehicleLabel(v: Vehicle): string {
  return v.confirm ? `${v.name} [CONFIRM]` : v.name;
}
