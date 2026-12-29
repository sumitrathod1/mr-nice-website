import { categoriesFor, vehiclesByType, type VehicleCategory } from "@/data/vehicles";
import { VehicleCard } from "./VehicleCard";

/**
 * Self-drive cars or two-wheelers grouped by category, with filter chips:
 * cars: All, Hatchback, SUV, 7-seater, Premium; two-wheelers: All, Scooters, Bikes.
 * The chips are radio buttons; the filtering is plain CSS (:has), so it needs no JavaScript.
 * Without :has support every group simply stays visible.
 * One list per type per page (the radio group and CSS are scoped by `listId`).
 */
export function VehicleList({
  type,
  listId,
  bookHref,
  priorityFirstImage = false,
}: {
  type: "car" | "bike";
  /** Unique id on the page, e.g. "car-list". */
  listId: string;
  /** "Book" link for a vehicle: "#book" on its own page, that page's URL elsewhere. */
  bookHref: (vehicleId: string) => string;
  priorityFirstImage?: boolean;
}) {
  const vehicles = vehiclesByType(type);
  const groups = categoriesFor(type)
    .map((c) => ({ ...c, vehicles: vehicles.filter((v) => v.category === c.id) }))
    .filter((g) => g.vehicles.length > 0);
  const firstWithImage = priorityFirstImage ? groups.flatMap((g) => g.vehicles).find((v) => v.image)?.id : undefined;
  const name = `${listId}-filter`;
  const chips: { id: "all" | VehicleCategory; label: string }[] = [{ id: "all", label: "All" }, ...groups];
  const css = groups
    .map((g) => `#${listId}:has(input[name="${name}"][value="${g.id}"]:checked) [data-vehicle-group]:not([data-vehicle-group="${g.id}"]){display:none}`)
    .join("\n");

  return (
    <div id={listId}>
      <style>{css}</style>
      <fieldset className="mb-6">
        <legend className="sr-only">{type === "car" ? "Show cars by type" : "Show scooters or bikes"}</legend>
        <div className="flex flex-wrap gap-2">
          {chips.map((c) => (
            <label key={c.id} className="cursor-pointer">
              <input type="radio" name={name} value={c.id} defaultChecked={c.id === "all"} className="peer sr-only" />
              <span className="inline-flex min-h-11 items-center rounded-full border-2 border-navy px-4 font-semibold text-navy peer-checked:bg-navy peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-plate">
                {c.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="space-y-10">
        {groups.map((g) => (
          <section key={g.id} data-vehicle-group={g.id} aria-labelledby={`${listId}-${g.id}`}>
            <h3 id={`${listId}-${g.id}`} className="mb-4 text-2xl font-bold text-navy">
              {g.label}
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {g.vehicles.map((v) => (
                <VehicleCard key={v.id} vehicle={v} headingLevel="h4" bookHref={bookHref(v.id)} priority={v.id === firstWithImage} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
