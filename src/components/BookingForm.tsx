"use client";

import { useId, useState, type FormEvent, type KeyboardEvent } from "react";
import { BUSINESS, TAXI_ENABLED } from "@/config/site";
import { findVehicle, vehiclesByType } from "@/data/vehicles";

export type BookingTab = "car" | "bike" | "taxi";

type Props = {
  /** Tab to open first. Falls back to the preselected vehicle's type, then "car". */
  defaultTab?: BookingTab;
  /** Vehicle id from src/data/vehicles.ts to preselect. */
  defaultVehicleId?: string;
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

const PICKUP_PLACES = [
  { value: "Shop", label: "Our shop in Nerul" },
  { value: "Mopa airport", label: "Mopa airport (GOX)" },
  { value: "Dabolim airport", label: "Dabolim airport (GOI)" },
  { value: "Hotel", label: "My hotel" },
];

const TRIP_TYPES = ["Airport transfer", "One-way", "Full day", "Sightseeing"];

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

function pushEvent(service: string, vehicle: string) {
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  // Only these keys. Never names, phone numbers or dates.
  w.dataLayer.push({ event: "booking_form_submit", service, vehicle, location: "BookingForm" });
}

function openWhatsApp(message: string) {
  const url = `https://wa.me/${BUSINESS.whatsappE164}?text=${encodeURIComponent(message)}`;
  const win = window.open(url, "_blank");
  if (win) {
    win.opener = null;
  } else {
    window.location.href = url;
  }
}

function initialTab(defaultTab?: BookingTab, defaultVehicleId?: string): BookingTab {
  const fromVehicle = findVehicle(defaultVehicleId)?.type;
  const tab = defaultTab ?? fromVehicle ?? "car";
  return tab === "taxi" && !TAXI_ENABLED ? "car" : tab;
}

const inputClass =
  "mt-1 block min-h-12 w-full rounded-lg border border-gray-500 bg-white px-3 py-2 text-base text-ink focus:border-navy";
const labelClass = "block text-sm font-semibold text-ink";

export function BookingForm({ defaultTab, defaultVehicleId }: Props) {
  const uid = useId();
  const tabs: BookingTab[] = TAXI_ENABLED ? ["car", "bike", "taxi"] : ["car", "bike"];

  const [tab, setTab] = useState<BookingTab>(() => initialTab(defaultTab, defaultVehicleId));
  const [vehicleId, setVehicleId] = useState<string>(() => {
    const v = findVehicle(defaultVehicleId);
    return v && v.type === initialTab(defaultTab, defaultVehicleId) ? v.id : "";
  });
  const [pickupPlace, setPickupPlace] = useState("Shop");
  const [tripType, setTripType] = useState(TRIP_TYPES[0]);
  const [error, setError] = useState("");

  const vehicles = vehiclesByType(tab);
  const id = (name: string) => `${uid}-${name}`;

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
        `Vehicle: ${vehicleName}`,
        `Trip type: ${get("tripType")}`,
        `Pickup place: ${get("pickupPlace")}`,
        `Drop place: ${get("dropPlace") || "-"}`,
        `Date: ${formatDate(date)}`,
        `Time: ${time}`,
        `Passengers: ${get("passengers")}`,
        `Name: ${get("name")}`,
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
      const place = get("pickupPlace");
      const placeText = place === "Hotel" ? `Hotel - ${get("hotelName")}` : place;
      lines = [
        `Hello ${BUSINESS.name},`,
        tab === "car" ? "I want to rent a self-drive car." : "I want to rent a bike/scooter.",
        "",
        `Vehicle: ${vehicleName}`,
        `Pickup: ${formatDate(get("pickupDate"))}, ${get("pickupTime")}`,
        `Return: ${formatDate(get("returnDate"))}, ${get("returnTime")}`,
        `Pickup place: ${placeText}`,
        `Name: ${get("name")}`,
      ];
    }

    lines.push("", "Please confirm availability and price.");
    setError("");
    pushEvent(SERVICE_KEY[tab], vehicleName);
    openWhatsApp(lines.join("\n"));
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
                {v.name}
              </option>
            ))}
          </select>
        </div>

        {tab === "taxi" ? (
          <TaxiFields id={id} tripType={tripType} setTripType={setTripType} dropRequired={dropRequired} />
        ) : (
          <SelfDriveFields key={tab} id={id} pickupPlace={pickupPlace} setPickupPlace={setPickupPlace} />
        )}

        <div className="sm:col-span-2">
          <label htmlFor={id("name")} className={labelClass}>
            Your name
          </label>
          <input id={id("name")} name="name" type="text" required autoComplete="name" className={inputClass} />
        </div>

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

      <div className={pickupPlace === "Hotel" ? "" : "sm:col-span-2"}>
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

      {pickupPlace === "Hotel" && (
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

function TaxiFields({
  id,
  tripType,
  setTripType,
  dropRequired,
}: FieldIds & { tripType: string; setTripType: (v: string) => void; dropRequired: boolean }) {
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
          className={inputClass}
        />
      </div>
    </>
  );
}
