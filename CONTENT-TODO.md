# Content to supply

Every placeholder on the site is listed here. Nothing below was invented. Each item needs a real answer from the owner.
Search the code for `[` to find them all.

## Site settings — `src/config/site.ts`

| Line | Placeholder | What is needed |
| ---- | ----------- | -------------- |
| 9 | `https://www.[DOMAIN]` | The real domain, e.g. `https://www.example.com` (keep `www.`, no trailing slash). Canonical URLs, sitemap, robots, JSON-LD, GTM and the proxy all read this. |
| 15 | `GTM-XXXXXXX` | The Google Tag Manager container ID. |
| 47 | `geo: null` | Shop latitude and longitude from Google Maps, as `{ latitude: 15.xx, longitude: 73.xx }`. Added to JSON-LD when set. |

## Vehicles — `src/data/vehicles.ts`

| Line | Placeholder | What is needed |
| ---- | ----------- | -------------- |
| 25, 35, 45 | `[CAR MODEL 1]`, `[CAR MODEL 2]`, `[CAR MODEL 3]` | Real self-drive car models. Add or remove entries to match the real fleet. |
| 55, 65 | `[BIKE MODEL 1]`, `[SCOOTER MODEL 1]` | Real bike and scooter models. |
| 26, 36, 46, 56, 66, 76, 86, 96 | `[SEATS]` | Seats for each vehicle, including taxi Sedan / Ertiga / Innova. |
| 27, 37, 47, 57, 67 | `[TRANSMISSION]` | Manual or Automatic. |
| 28, 38, 48, 58, 68 | `[FUEL]` | Petrol, Diesel, CNG or Electric. |
| 29, 39, 49, 59, 69 | `pricePerDay: null` | Price per day in INR. Shows as `[PRICE]` until set (`src/components/VehicleCard.tsx` line 17). |
| 30, 40, 50, 60, 70, 80, 90, 100 | `image: null` | Real photo of each vehicle (put it in `public/vehicles/`, then set e.g. `"/vehicles/car-1.jpg"`). A manufacturer photo must be labelled "Representative image". |

## Home page — `src/app/page.tsx`

| Line | Placeholder | What is needed |
| ---- | ----------- | -------------- |
| 73 | `[DOCUMENTS: item 1..3]` | The documents a customer must show (and whether originals or copies). Add or remove items. |
| 90 | Hero "Photo coming soon" | A real photo of the vehicles or shop. |
| 185 | Shop front "Photo coming soon" | A real photo of the shop front, so people can find it. |
| 58–71 | How it works text | Confirm the three steps match how bookings really work. |

## Service cards — `src/components/ServiceCard.tsx`

| Line | Placeholder | What is needed |
| ---- | ----------- | -------------- |
| 26 | "Photo coming soon" (4 cards) | One real photo per service: self-drive car, bike/scooter, taxi, airport pickup. |

## FAQs — `src/data/faqs.ts`

| Line | Placeholder | What is needed |
| ---- | ----------- | -------------- |
| 9 | `[FAQ ANSWER: documents needed]` | Answer. |
| 13 | `[FAQ ANSWER: deposit amount and how it is returned]` | Answer. Remove the question if there is no deposit. |
| 17 | `[FAQ ANSWER: airport pickup and any extra charge]` | Answer. |
| 21 | `[FAQ ANSWER: hotel delivery areas and charges]` | Answer. |
| 26 | `[FAQ ANSWER: taxi booking steps and how fares are set]` | Answer (shown when TAXI_ENABLED is true). |
| 30 | `[FAQ ANSWER: payment methods and when to pay]` | Answer (shown when TAXI_ENABLED is false). |

The answers also appear in the FAQPage JSON-LD. Fill them in before launch.

## Pages still to write (Phase 3)

These are stubs that say "Coming in Phase 3". They are `noindex` and left out of the sitemap until written
(set `ready: true` in `src/config/routes.ts` when done).

- `/contact/` — `src/app/contact/page.tsx`
- `/privacy-policy/` — `src/app/privacy-policy/page.tsx` (needs the owner's privacy wording)
- `/terms/` — `src/app/terms/page.tsx` (rental terms, age limits, fuel policy, damage, etc.)
- `/cancellation-refund-policy/` — `src/app/cancellation-refund-policy/page.tsx`
