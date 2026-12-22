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
  /** Path to a real photo in /public. Keep null until a real photo exists. */
  image: string | null;
  /** true when `image` is not a photo of this business's own vehicle. */
  imageRepresentative?: boolean;
  /** Detail page, if the vehicle has one. */
  page?: string;
};

/**
 * Vehicle categories (no model names for now, as requested).
 * Every "[...]" value and every `confirm: true` needs the owner's answer.
 * See CONTENT-TODO.md.
 */
export const VEHICLES: Vehicle[] = [
  // Self-drive cars
  { id: "car-hatchback", type: "car", name: "Hatchback", confirm: true, seats: "[SEATS]", transmission: "[TRANSMISSION]", fuel: "[FUEL]", pricePerDay: null, image: null },
  { id: "car-sedan", type: "car", name: "Sedan", confirm: true, seats: "[SEATS]", transmission: "[TRANSMISSION]", fuel: "[FUEL]", pricePerDay: null, image: null },
  { id: "car-suv", type: "car", name: "SUV", confirm: true, seats: "[SEATS]", transmission: "[TRANSMISSION]", fuel: "[FUEL]", pricePerDay: null, image: null },
  { id: "car-7-seater", type: "car", name: "7-seater", confirm: true, seats: 7, transmission: "[TRANSMISSION]", fuel: "[FUEL]", pricePerDay: null, image: null },

  // Two-wheelers
  { id: "bike-scooter", type: "bike", name: "Scooter", confirm: true, seats: "[SEATS]", transmission: "[TRANSMISSION]", fuel: "[FUEL]", pricePerDay: null, image: null },
  { id: "bike-bike", type: "bike", name: "Bike", confirm: true, seats: "[SEATS]", transmission: "[TRANSMISSION]", fuel: "[FUEL]", pricePerDay: null, image: null },

  // Taxis (with driver)
  { id: "taxi-sedan", type: "taxi", name: "Sedan", confirm: false, seats: "[SEATS]", transmission: null, fuel: null, pricePerDay: null, image: null, page: "/taxi-service-goa/sedan/" },
  { id: "taxi-ertiga", type: "taxi", name: "Ertiga", confirm: false, seats: "[SEATS]", transmission: null, fuel: null, pricePerDay: null, image: null, page: "/taxi-service-goa/ertiga/" },
  { id: "taxi-innova", type: "taxi", name: "Innova", confirm: false, seats: "[SEATS]", transmission: null, fuel: null, pricePerDay: null, image: null, page: "/taxi-service-goa/innova/" },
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
