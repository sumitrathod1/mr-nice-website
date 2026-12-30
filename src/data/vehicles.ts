import type { SitePhoto } from "./photos";

export type VehicleType = "car" | "bike" | "taxi";

/** Self-drive car groups, in the order they are shown (filter chips and sections). */
export type CarCategory = "hatchback" | "suv" | "7-seater" | "premium";
export const CAR_CATEGORIES: { id: CarCategory; label: string; singular: string }[] = [
  { id: "hatchback", label: "Hatchback", singular: "Hatchback" },
  { id: "suv", label: "SUV", singular: "SUV" },
  { id: "7-seater", label: "7-seater", singular: "7-seater" },
  { id: "premium", label: "Premium", singular: "Premium" },
];

/** Two-wheeler groups (filter chips "Scooters" / "Bikes"; the card shows the singular as its type). */
export type BikeCategory = "scooter" | "bike";
export const BIKE_CATEGORIES: { id: BikeCategory; label: string; singular: string }[] = [
  { id: "scooter", label: "Scooters", singular: "Scooter" },
  { id: "bike", label: "Bikes", singular: "Bike" },
];

export type VehicleCategory = CarCategory | BikeCategory;

/** Filter groups for a vehicle list, by vehicle type. */
export function categoriesFor(type: "car" | "bike"): { id: VehicleCategory; label: string; singular: string }[] {
  return type === "car" ? CAR_CATEGORIES : BIKE_CATEGORIES;
}

export type Vehicle = {
  id: string;
  type: VehicleType;
  /** Model name (self-drive cars and two-wheelers) or category name (taxis). */
  name: string;
  /** Group of a self-drive car or two-wheeler (filter chips on the list). */
  category?: VehicleCategory;
  /** true = the owner has not confirmed this category yet; shown with "[CONFIRM]". */
  confirm: boolean;
  /**
   * Cars: seats (manufacturer's standard for the model). Taxis: maximum passengers, as
   * confirmed by the owner (shown as "Up to N passengers"). Two-wheelers: null (not shown).
   */
  seats: number | string | null;
  /** null = not shown. */
  transmission: string | null;
  /** null = not shown. */
  fuel: string | null;
  /** Price per day in INR. No prices at launch: keep null ("Rates on WhatsApp"). Not used for taxis. */
  pricePerDay: number | null;
  /**
   * Photo with its pixel size and plain alt text. Real photo first (/public/photos);
   * only when none exists, an AI image (/public/photos/ai) with imageIsAI: true.
   * null = "Photo coming soon" placeholder.
   */
  image: SitePhoto | null;
  /** true when `image` is AI-generated: the card shows a "Representative image" badge and the alt ends "(representative image)". */
  imageIsAI?: boolean;
  /** Detail page, if the vehicle has one. */
  page?: string;
};

/**
 * Self-drive cars: one entry per model, as given by the owner. Bikes and taxis: categories.
 * Photo rule: real photo first; an AI image only when no real photo of the model exists.
 * Never a taxi (yellow-plate) photo on a self-drive card: ertiga-taxi-white-angle has a
 * self-drive (black) plate and is used for the self-drive Ertiga only, never on taxi cards.
 * Every "[...]" value and every `confirm: true` needs the owner's answer.
 * See CONTENT-TODO.md.
 */
export const VEHICLES: Vehicle[] = [
  // Self-drive cars (shown grouped by category)
  { id: "car-maruti-swift", type: "car", name: "Maruti Swift", category: "hatchback", confirm: false, seats: 5, transmission: null, fuel: null, pricePerDay: null,
    image: { src: "/photos/swift-white-front.webp", width: 720, height: 720, alt: "White Maruti Swift available for self-drive rental in Goa" } },
  { id: "car-maruti-baleno", type: "car", name: "Maruti Baleno", category: "hatchback", confirm: false, seats: 5, transmission: null, fuel: null, pricePerDay: null,
    image: { src: "/photos/baleno-white-front.webp", width: 1012, height: 1012, alt: "White Maruti Baleno available for self-drive rental in Goa" } },
  { id: "car-hyundai-creta", type: "car", name: "Hyundai Creta", category: "suv", confirm: false, seats: 5, transmission: null, fuel: null, pricePerDay: null,
    image: { src: "/photos/ai/hyundai-creta-ai.webp", width: 1600, height: 900, alt: "Hyundai Creta for self-drive rental in Goa (representative image)" }, imageIsAI: true },
  { id: "car-toyota-taisor", type: "car", name: "Toyota Taisor", category: "suv", confirm: false, seats: 5, transmission: null, fuel: null, pricePerDay: null,
    image: null },
  { id: "car-maruti-ertiga", type: "car", name: "Maruti Ertiga", category: "7-seater", confirm: false, seats: 7, transmission: null, fuel: null, pricePerDay: null,
    image: { src: "/photos/ertiga-taxi-white-angle.webp", width: 1152, height: 1152, alt: "White Maruti Ertiga available for self-drive rental in Goa" } },
  { id: "car-mahindra-thar-hardtop", type: "car", name: "Mahindra Thar (hardtop)", category: "suv", confirm: false, seats: 4, transmission: null, fuel: null, pricePerDay: null,
    image: { src: "/photos/ai/mahindra-thar-hardtop-ai.webp", width: 1600, height: 900, alt: "Mahindra Thar hardtop for self-drive rental in Goa (representative image)" }, imageIsAI: true },
  { id: "car-mahindra-thar-convertible", type: "car", name: "Mahindra Thar (convertible)", category: "suv", confirm: false, seats: 4, transmission: null, fuel: null, pricePerDay: null,
    image: { src: "/photos/thar-red-side-angle.webp", width: 1280, height: 778, alt: "Red Mahindra Thar convertible available for self-drive rental in Goa" } },
  { id: "car-toyota-innova-crysta", type: "car", name: "Toyota Innova Crysta", category: "7-seater", confirm: false, seats: 7, transmission: null, fuel: null, pricePerDay: null,
    image: { src: "/photos/innova-crysta-side-angle.webp", width: 591, height: 591, alt: "White Toyota Innova Crysta available for self-drive rental in Goa" } },
  { id: "car-toyota-innova-hycross", type: "car", name: "Toyota Innova Hycross", category: "7-seater", confirm: false, seats: 7, transmission: null, fuel: null, pricePerDay: null,
    image: { src: "/photos/innova-hycross-front.webp", width: 960, height: 960, alt: "White Toyota Innova Hycross available for self-drive rental in Goa" } },
  { id: "car-toyota-fortuner", type: "car", name: "Toyota Fortuner", category: "premium", confirm: false, seats: 7, transmission: null, fuel: null, pricePerDay: null,
    image: { src: "/photos/fortuner-white-side.webp", width: 960, height: 640, alt: "Toyota Fortuner available for self-drive rental in Goa" } },
  { id: "car-mini-cooper", type: "car", name: "MINI Cooper", category: "premium", confirm: false, seats: 4, transmission: null, fuel: null, pricePerDay: null,
    image: { src: "/photos/mini-cooper-s-yellow-angle.webp", width: 960, height: 960, alt: "Yellow MINI Cooper available for self-drive rental in Goa" } },

  // Two-wheelers: one entry per model (owner's list)
  { id: "bike-honda-activa-6g", type: "bike", name: "Honda Activa 6G", category: "scooter", confirm: false, seats: null, transmission: null, fuel: null, pricePerDay: null,
    image: { src: "/photos/ai/honda-activa-ai.webp", width: 1600, height: 900, alt: "Honda Activa 6G scooter for rental in Goa (representative image)" }, imageIsAI: true },
  { id: "bike-honda-dio", type: "bike", name: "Honda Dio", category: "scooter", confirm: false, seats: null, transmission: null, fuel: null, pricePerDay: null,
    image: { src: "/photos/ai/honda-dio-ai.webp", width: 1600, height: 900, alt: "Honda Dio scooter for rental in Goa (representative image)" }, imageIsAI: true },
  { id: "bike-yamaha-fascino-125", type: "bike", name: "Yamaha Fascino 125", category: "scooter", confirm: false, seats: null, transmission: null, fuel: null, pricePerDay: null,
    image: { src: "/photos/yamaha-scooter-red-front.webp", width: 591, height: 1182, alt: "Red Yamaha Fascino scooter available for rental in Goa" } },
  // Named "Royal Enfield": the photo shows a Classic, but not clearly a Classic 350.
  { id: "bike-royal-enfield", type: "bike", name: "Royal Enfield", category: "bike", confirm: false, seats: null, transmission: null, fuel: null, pricePerDay: null,
    image: { src: "/photos/royal-enfield-classic-red-side.webp", width: 720, height: 430, alt: "Red Royal Enfield motorbike available for rental in Goa" } },

  // Taxis (with driver). seats = maximum passengers, confirmed by the owner.
  { id: "taxi-sedan", type: "taxi", name: "Sedan", confirm: false, seats: 4, transmission: null, fuel: null, pricePerDay: null, page: "/taxi-service-goa/sedan/",
    // AI image until a real photo of the sedan taxi arrives. No model name.
    image: { src: "/photos/ai/sedan-taxi-ai.webp", width: 1600, height: 900, alt: "Sedan taxi in Goa (representative image)" }, imageIsAI: true },
  { id: "taxi-ertiga", type: "taxi", name: "Ertiga", confirm: false, seats: 6, transmission: null, fuel: null, pricePerDay: null, page: "/taxi-service-goa/ertiga/",
    image: { src: "/photos/ertiga-taxi-garland-front.webp", width: 960, height: 960, alt: "White Ertiga taxi with a flower garland in Goa" } },
  { id: "taxi-innova", type: "taxi", name: "Innova", confirm: false, seats: 7, transmission: null, fuel: null, pricePerDay: null, page: "/taxi-service-goa/innova/",
    image: { src: "/photos/innova-crysta-taxi-front.webp", width: 720, height: 720, alt: "White Toyota Innova Crysta taxi in Goa" } },
];

export function vehiclesByType(type: VehicleType): Vehicle[] {
  return VEHICLES.filter((v) => v.type === type);
}

export function findVehicle(id: string | undefined): Vehicle | undefined {
  return id ? VEHICLES.find((v) => v.id === id) : undefined;
}

/** Maximum passengers of a taxi, or null when not known. */
export function taxiCapacity(v: Vehicle | undefined): number | null {
  return v && v.type === "taxi" && typeof v.seats === "number" ? v.seats : null;
}

/** "Sedan (up to 4), Ertiga (up to 6), Innova (up to 7)" from the taxi data. */
export function taxiCapacityList(): string {
  return vehiclesByType("taxi")
    .map((v) => (taxiCapacity(v) === null ? v.name : `${v.name} (up to ${taxiCapacity(v)})`))
    .join(", ");
}

/** Name as shown on the site: unconfirmed categories carry a visible "[CONFIRM]". */
export function vehicleLabel(v: Vehicle): string {
  return v.confirm ? `${v.name} [CONFIRM]` : v.name;
}
