export type VehicleType = "car" | "bike" | "taxi";

export type Vehicle = {
  id: string;
  type: VehicleType;
  name: string;
  /** Number of seats, or a placeholder string until confirmed. */
  seats: number | string;
  transmission: "Manual" | "Automatic" | string | null;
  fuel: "Petrol" | "Diesel" | "CNG" | "Electric" | string | null;
  /** Price per day in INR. Keep null until the owner confirms prices. */
  pricePerDay: number | null;
  /** Path to a real photo in /public. Keep null until a real photo exists. */
  image: string | null;
};

/**
 * Placeholder fleet. Replace every "[...]" value with real details.
 * See CONTENT-TODO.md.
 */
export const VEHICLES: Vehicle[] = [
  {
    id: "car-1",
    type: "car",
    name: "[CAR MODEL 1]",
    seats: "[SEATS]",
    transmission: "[TRANSMISSION]",
    fuel: "[FUEL]",
    pricePerDay: null,
    image: null,
  },
  {
    id: "car-2",
    type: "car",
    name: "[CAR MODEL 2]",
    seats: "[SEATS]",
    transmission: "[TRANSMISSION]",
    fuel: "[FUEL]",
    pricePerDay: null,
    image: null,
  },
  {
    id: "car-3",
    type: "car",
    name: "[CAR MODEL 3]",
    seats: "[SEATS]",
    transmission: "[TRANSMISSION]",
    fuel: "[FUEL]",
    pricePerDay: null,
    image: null,
  },
  {
    id: "bike-1",
    type: "bike",
    name: "[BIKE MODEL 1]",
    seats: "[SEATS]",
    transmission: "[TRANSMISSION]",
    fuel: "[FUEL]",
    pricePerDay: null,
    image: null,
  },
  {
    id: "bike-2",
    type: "bike",
    name: "[SCOOTER MODEL 1]",
    seats: "[SEATS]",
    transmission: "[TRANSMISSION]",
    fuel: "[FUEL]",
    pricePerDay: null,
    image: null,
  },
  {
    id: "taxi-sedan",
    type: "taxi",
    name: "Sedan",
    seats: "[SEATS]",
    transmission: null,
    fuel: null,
    pricePerDay: null,
    image: null,
  },
  {
    id: "taxi-ertiga",
    type: "taxi",
    name: "Ertiga",
    seats: "[SEATS]",
    transmission: null,
    fuel: null,
    pricePerDay: null,
    image: null,
  },
  {
    id: "taxi-innova",
    type: "taxi",
    name: "Innova",
    seats: "[SEATS]",
    transmission: null,
    fuel: null,
    pricePerDay: null,
    image: null,
  },
];

export function vehiclesByType(type: VehicleType): Vehicle[] {
  return VEHICLES.filter((v) => v.type === type);
}

export function findVehicle(id: string | undefined): Vehicle | undefined {
  return id ? VEHICLES.find((v) => v.id === id) : undefined;
}
