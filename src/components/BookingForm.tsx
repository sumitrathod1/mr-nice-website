"use client";

import { useEffect, useId, useState, type FormEvent, type KeyboardEvent } from "react";
import { AIRPORT_SELF_DRIVE_DELIVERY, BUSINESS, TAXI_ENABLED } from "@/config/site";
import { findVehicle, taxiCapacity, vehicleLabel, vehiclesByType } from "@/data/vehicles";
import { pushAndNavigate } from "@/lib/track";

export type BookingTab = "car" | "bike" | "taxi";

type Props = {
  /** Tab to open first. Falls back to the preselected vehicle's type, then "car". */
  defaultTab?: BookingTab;
  /** Vehicle id from src/data/vehicles.ts to preselect. */
  defaultVehicleId?: string;
  /** Taxi trip type to preselect, e.g. "Airport transfer". */
  defaultTripType?: TripType;
  /** Trip page name added to the WhatsApp message, e.g. "Dudhsagar trip". */
  tripName?: string;
};

const TAB_LABELS: Record<BookingTab, string> = {
  car: "Self-drive car",
  bike: "Bike/scooter",
  taxi: "Taxi",
};

const SERVICE_KEY: Record<BookingTab, string> = {
  car: "self_drive_car",
  bike: "bike_scooter",
  taxi: "taxi",
};

/**
 * Self-drive pickup places. Airport delivery is only offered when
 * AIRPORT_SELF_DRIVE_DELIVERY is true (src/config/site.ts).
 * `message` is the full text written into the WhatsApp message.
 */
const PICKUP_PLACES = [
  { value: "shop", label: "Our shop in Nerul", message: "Our shop in Nerul" },
  ...(AIRPORT_SELF_DRIVE_DELIVERY
    ? [
        { value: "mopa", label: "Mopa airport (GOX)", message: "Mopa airport (GOX)" },
        { value: "dabolim", label: "Dabolim airport (GOI)", message: "Dabolim airport (GOI)" },
      ]
    : []),
  { value: "hotel", label: "My hotel [CONFIRM HOTEL DELIVERY]", message: "My hotel" },
];

const TRIP_TYPES = ["Airport transfer", "One-way", "Full day", "Sightseeing"] as const;
export type TripType = (typeof TRIP_TYPES)[number];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-12-22" -> "22 Dec 2026" (no locale differences between browsers). */
function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  const month = MONTHS[Number(m) - 1];
  return y && month && d ? `${Number(d)} ${month} ${y}` : iso;
}

function toDate(date: string, time: string): Date {
  return new Date(`${date}T${time}`);
}


function initialTab(defaultTab?: BookingTab, defaultVehicleId?: string): BookingTab {
  const fromVehicle = findVehicle(defaultVehicleId)?.type;
  const tab = defaultTab ?? fromVehicle ?? "car";
  return tab === "taxi" && !TAXI_ENABLED ? "car" : tab;
}

const inputClass =
  "mt-1 block min-h-12 w-full rounded-lg border border-gray-500 bg-white px-3 py-2 text-base text-ink focus:border-navy";
const labelClass = "block text-sm font-semibold text-ink";

export function BookingForm({ defaultTab, defaultVehicleId, defaultTripType, tripName }: Props) {
  const uid = useId();
  const tabs: BookingTab[] = TAXI_ENABLED ? ["car", "bike", "taxi"] : ["car", "bike"];

  const [tab, setTab] = useState<BookingTab>(() => initialTab(defaultTab, defaultVehicleId));
  const [vehicleId, setVehicleId] = useState<string>(() => {
    const v = findVehicle(defaultVehicleId);
    return v && v.type === initialTab(defaultTab, defaultVehicleId) ? v.id : "";
  });
  const [pickupPlace, setPickupPlace] = useState(PICKUP_PLACES[0].value);
  const [tripType, setTripType] = useState<string>(defaultTripType ?? TRIP_TYPES[0]);
  const [error, setError] = useState("");

  const vehicles = vehiclesByType(tab);
  const id = (name: string) => `${uid}-${name}`;

  // "Book" links on vehicle cards (a[data-book-vehicle]) and ?vehicle=<id> in the URL
  // select that vehicle here. The link itself scrolls to the form (#book).
  useEffect(() => {
    function pick(vehicleIdToPick: string | null) {
      const v = findVehicle(vehicleIdToPick ?? undefined);
      if (!v || (v.type === "taxi" && !TAXI_ENABLED)) return;
      setTab(v.type);
      setVehicleId(v.id);
      setError("");
    }
    const fromUrl = new URLSearchParams(window.location.search).get("vehicle");
    if (fromUrl) queueMicrotask(() => pick(fromUrl));
    function onClick(e: MouseEvent) {
      const link = e.target instanceof Element ? e.target.closest("a[data-book-vehicle]") : null;
      if (link) pick(link.getAttribute("data-book-vehicle"));
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  function selectTab(next: BookingTab) {
    if (next === tab) return;
    setTab(next);
    setError("");
    if (findVehicle(vehicleId)?.type !== next) setVehicleId("");
  }

  function onTabKey(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const i = tabs.indexOf(tab);
    const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
    selectTab(next);
    document.getElementById(id(`tab-${next}`))?.focus();
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const vehicleName = findVehicle(vehicleId)?.name ?? "Not sure yet";
    const now = Date.now() - 5 * 60 * 1000;

    let lines: string[];

    if (tab === "taxi") {
      const date = get("date");
      const time = get("time");
      if (toDate(date, time).getTime() < now) {
        setError("The pickup date and time cannot be in the past.");
        return;
      }
      lines = [
        `Hello ${BUSINESS.name},`,
        "I want to book a taxi.",
        "",
        ...(tripName ? [`Trip: ${tripName}`] : []),
        `Vehicle: ${vehicleName}`,
        `Trip type: ${get("tripType")}`,
        `Pickup place: ${get("pickupPlace")}`,
        `Drop place: ${get("dropPlace") || "-"}`,
        `Date: ${formatDate(date)}`,
        `Time: ${time}`,
        `Passengers: ${get("passengers")}`,
      ];
    } else {
      const pickup = toDate(get("pickupDate"), get("pickupTime"));
      const ret = toDate(get("returnDate"), get("returnTime"));
      if (pickup.getTime() < now) {
        setError("The pickup date and time cannot be in the past.");
        return;
      }
      if (!(ret.getTime() > pickup.getTime())) {
        setError("The return date and time must be after the pickup date and time.");
        return;
      }
      const place = PICKUP_PLACES.find((p) => p.value === get("pickupPlace")) ?? PICKUP_PLACES[0];
      const placeText = place.value === "hotel" ? `${place.message}: ${get("hotelName")}` : place.message;
      lines = [
        `Hello ${BUSINESS.name},`,
        tab === "car" ? "I want to rent a self-drive car." : "I want to rent a bike/scooter.",
        "",
        `Vehicle: ${vehicleName}`,
        `Pickup: ${formatDate(get("pickupDate"))}, ${get("pickupTime")}`,
        `Return: ${formatDate(get("returnDate"))}, ${get("returnTime")}`,
        `Pickup place: ${placeText}`,
      ];
    }

    lines.push("", "Please confirm availability and the rate.");
    setError("");
    const url = `https://wa.me/${BUSINESS.whatsappE164}?text=${encodeURIComponent(lines.join("\n"))}`;
    // Only service, vehicle and location are tracked. Never names, phone numbers or dates.
    // The form asks for no name: WhatsApp already shows who sent the message.
    pushAndNavigate({ event: "booking_form_submit", service: SERVICE_KEY[tab], vehicle: vehicleName, location: "BookingForm" }, url);
  }

  const dropRequired = tripType === "Airport transfer" || tripType === "One-way";

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
      <div role="tablist" aria-label="What do you want to book?" className={`grid gap-2 ${tabs.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
        {tabs.map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            id={id(`tab-${t}`)}
            aria-selected={tab === t}
            aria-controls={id("panel")}
            tabIndex={tab === t ? 0 : -1}
            onClick={() => selectTab(t)}
            onKeyDown={onTabKey}
            className={`min-h-12 rounded-lg border px-2 py-2 text-sm font-semibold sm:text-base ${
              tab === t ? "border-navy bg-navy text-white" : "border-gray-500 bg-white text-navy hover:bg-gray-100"
            }`}
          >
            {TAB_LABELS[t]}
          </button>
        ))}
      </div>

      <form
        id={id("panel")}
        role="tabpanel"
        aria-labelledby={id(`tab-${tab}`)}
        onSubmit={onSubmit}
        className="mt-5 grid gap-4 sm:grid-cols-2"
      >
        <div className="sm:col-span-2">
          <label htmlFor={id("vehicle")} className={labelClass}>
            Vehicle
          </label>
          <select
            id={id("vehicle")}
            name="vehicle"
            value={vehicleId}
            onChange={(e) => setVehicleId(e.target.value)}
            className={inputClass}
          >
            <option value="">Not sure yet</option>
            {vehicles.map((v) => (
              <option key={v.id} value={v.id}>
                {vehicleLabel(v)}
              </option>
            ))}
          </select>
        </div>

        {tab === "taxi" ? (
          <TaxiFields
            id={id}
            tripType={tripType}
            setTripType={setTripType}
            dropRequired={dropRequired}
            capacity={taxiCapacity(findVehicle(vehicleId))}
          />
        ) : (
          <SelfDriveFields key={tab} id={id} pickupPlace={pickupPlace} setPickupPlace={setPickupPlace} />
        )}

        {error && (
          <p role="alert" className="rounded-lg border border-red-700 bg-red-50 p-3 text-sm font-medium text-red-800 sm:col-span-2">
            {error}
          </p>
        )}

        <div className="sm:col-span-2">
          <button
            type="submit"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-whatsapp px-5 py-3 text-base font-bold text-whatsapp-ink hover:bg-whatsapp-dark sm:w-auto"
          >
            Send on WhatsApp
          </button>
          <p className="mt-2 text-sm text-muted">
            This opens WhatsApp with your details filled in. Nothing is stored on this website.
          </p>
        </div>
      </form>
    </div>
  );
}

type FieldIds = { id: (name: string) => string };

function SelfDriveFields({
  id,
  pickupPlace,
  setPickupPlace,
}: FieldIds & { pickupPlace: string; setPickupPlace: (v: string) => void }) {
  return (
    <>
      <fieldset className="grid grid-cols-2 gap-3 sm:col-span-2">
        <legend className="mb-1 text-base font-bold text-navy">Pickup</legend>
        <div>
          <label htmlFor={id("pickupDate")} className={labelClass}>
            Pickup date
          </label>
          <input id={id("pickupDate")} name="pickupDate" type="date" required className={inputClass} />
        </div>
        <div>
          <label htmlFor={id("pickupTime")} className={labelClass}>
            Pickup time
          </label>
          <input id={id("pickupTime")} name="pickupTime" type="time" required className={inputClass} />
        </div>
      </fieldset>

      <fieldset className="grid grid-cols-2 gap-3 sm:col-span-2">
        <legend className="mb-1 text-base font-bold text-navy">Return</legend>
        <div>
          <label htmlFor={id("returnDate")} className={labelClass}>
            Return date
          </label>
          <input id={id("returnDate")} name="returnDate" type="date" required className={inputClass} />
        </div>
        <div>
          <label htmlFor={id("returnTime")} className={labelClass}>
            Return time
          </label>
          <input id={id("returnTime")} name="returnTime" type="time" required className={inputClass} />
        </div>
      </fieldset>

      <div className={pickupPlace === "hotel" ? "" : "sm:col-span-2"}>
        <label htmlFor={id("pickupPlace")} className={labelClass}>
          Pickup place
        </label>
        <select
          id={id("pickupPlace")}
          name="pickupPlace"
          value={pickupPlace}
          onChange={(e) => setPickupPlace(e.target.value)}
          className={inputClass}
        >
          {PICKUP_PLACES.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>
      </div>

      {pickupPlace === "hotel" && (
        <div>
          <label htmlFor={id("hotelName")} className={labelClass}>
            Hotel name
          </label>
          <input id={id("hotelName")} name="hotelName" type="text" required className={inputClass} />
        </div>
      )}
    </>
  );
}

/**
 * Hint when the group is bigger than the chosen taxi takes (limits from src/data/vehicles.ts):
 * names the taxis that do fit, or, above the largest, asks the customer to message us.
 */
function capacityHint(passengers: number, capacity: number | null): string {
  if (!Number.isFinite(passengers) || passengers < 1) return "";
  const taxis = vehiclesByType("taxi").filter((v) => taxiCapacity(v) !== null);
  const largest = taxis.reduce((m, v) => Math.max(m, taxiCapacity(v) ?? 0), 0);
  const tooMany = capacity !== null ? passengers > capacity : passengers > largest;
  if (!tooMany) return "";
  const fits = taxis.filter((v) => (taxiCapacity(v) ?? 0) >= passengers).map((v) => v.name);
  if (fits.length > 0) {
    const list = fits.length === 1 ? fits[0] : `${fits.slice(0, -1).join(", ")} or ${fits[fits.length - 1]}`;
    return `For ${passengers} passengers choose ${list}`;
  }
  return `Our taxis take up to ${largest} passengers. For ${passengers} passengers, message us on WhatsApp.`;
}

function TaxiFields({
  id,
  tripType,
  setTripType,
  dropRequired,
  capacity,
}: FieldIds & { tripType: string; setTripType: (v: string) => void; dropRequired: boolean; capacity: number | null }) {
  const [passengers, setPassengers] = useState(1);
  const hint = capacityHint(passengers, capacity);
  return (
    <>
      <div className="sm:col-span-2">
        <label htmlFor={id("tripType")} className={labelClass}>
          Trip type
        </label>
        <select
          id={id("tripType")}
          name="tripType"
          value={tripType}
          onChange={(e) => setTripType(e.target.value)}
          className={inputClass}
        >
          {TRIP_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={id("pickupPlace")} className={labelClass}>
          Pickup place
        </label>
        <input id={id("pickupPlace")} name="pickupPlace" type="text" required className={inputClass} />
      </div>
      <div>
        <label htmlFor={id("dropPlace")} className={labelClass}>
          Drop place{!dropRequired && <span className="font-normal text-muted"> (optional)</span>}
        </label>
        <input id={id("dropPlace")} name="dropPlace" type="text" required={dropRequired} className={inputClass} />
      </div>
      <div>
        <label htmlFor={id("date")} className={labelClass}>
          Date
        </label>
        <input id={id("date")} name="date" type="date" required className={inputClass} />
      </div>
      <div>
        <label htmlFor={id("time")} className={labelClass}>
          Time
        </label>
        <input id={id("time")} name="time" type="time" required className={inputClass} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={id("passengers")} className={labelClass}>
          Passengers
        </label>
        <input
          id={id("passengers")}
          name="passengers"
          type="number"
          inputMode="numeric"
          min={1}
          max={20}
          defaultValue={1}
          required
          onChange={(e) => setPassengers(e.target.valueAsNumber)}
          aria-describedby={id("passengersHint")}
          className={inputClass}
        />
        <p id={id("passengersHint")} aria-live="polite" className="mt-1 text-sm font-medium text-navy empty:hidden">
          {hint}
        </p>
      </div>
    </>
  );
}
