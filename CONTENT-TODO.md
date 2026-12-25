# Content to supply

Every placeholder on the site is listed here. Nothing below was invented: each item needs a real answer from the owner.
Placeholders are shown on the page in `[SQUARE BRACKETS]`. Search the code for `[` to find them.

FAQ answers that still contain a placeholder are shown on the page but are **left out of the FAQPage schema** until real text replaces them.
Line numbers are as of Phase 3 (vehicle photos added).

## 1. Site settings: `src/config/site.ts`

| Line | Placeholder | What is needed |
| ---- | ----------- | -------------- |
| 9 | `https://www.[DOMAIN]` | The real domain (keep `www.`, no trailing slash). Canonicals, sitemap, robots, JSON-LD, GTM and the proxy read it. |
| 20 | `AIRPORT_SELF_DRIVE_DELIVERY = false` | Confirm whether self-drive cars or bikes can be delivered at Mopa / Dabolim airport. If yes, set `true` and fill `[AIRPORT DELIVERY CHARGE]`. |
| 26 | `GTM-XXXXXXX` | Google Tag Manager container ID. |
| 60 | `email: null` → shows `[CONTACT EMAIL]` | Public contact email for privacy requests (privacy policy page). |
| 62 | `geo: null` | Shop latitude and longitude from Google Maps. Added to JSON-LD when set. |
| 68 | `googleMaps: null` → shows `[GOOGLE MAPS LINK]` | The Google Maps link of the business profile (Share → Copy link). Until set, "Open in Google Maps" searches for the address. |
| 70 | `googleReviews: null` → shows `[GOOGLE REVIEWS LINK]` | The "Read reviews" link of the Google Business Profile (contact page). |

## 2. Taxi trips: `src/config/trips.ts`

| Line | Placeholder | What is needed |
| ---- | ----------- | -------------- |
| 19 | goa-sightseeing `[UNCONFIRMED]`, `enabled: false` | Confirm the trip is offered, then set `enabled: true`. Page content: `src/data/trip-pages.ts` (section 9). |
| 20 | dudhsagar-trip `[UNCONFIRMED]`, `enabled: false` | Same. |
| 21 | outstation-taxi `[UNCONFIRMED]`, `enabled: false` | Same. |

## 3. Vehicles: `src/data/vehicles.ts`

No model names for now. Categories are shown with `[CONFIRM]` until the owner confirms them (`confirm: true` → set to `false`).

| Line | Item | What is needed |
| ---- | ---- | -------------- |
| 38–44 | Cars: Hatchback, Sedan, SUV, 7-seater `[CONFIRM]` | Confirm each car category is offered; remove any that are not. |
| 46–49 | Two-wheelers: Scooter, Bike `[CONFIRM]` | Confirm each category. |
| 38–49 | `[SEATS]`, `[TRANSMISSION]`, `[FUEL]` | Seats, Manual/Automatic, Petrol/Diesel/CNG/Electric for each self-drive category. |
| 38–49 | `pricePerDay: null` → shows `[PRICE]` | Price per day in INR (`src/components/VehicleCard.tsx` line 34 shows `[PRICE]` until set). |
| 52–56 | Taxi Sedan / Ertiga / Innova `[SEATS]` | Passenger seats of each taxi. |
| 46–47 | Scooter photo: `yamaha-scooter-red-front` | Confirm the Yamaha scooter is rented out self-drive. If not, set `image: null`. |
| 40, 43 | Self-drive Sedan and 7-seater: `image: null` | A real photo of a self-drive car in each category (no taxi photos). Placeholder shows until set. |
| 52 | Taxi Sedan: `image: null` | A real photo of the sedan taxi. Placeholder shows until set. |
| — | Garlanded white Toyota (`public/photos/toyota-white-garland-front.webp`, not used) | Its model, and whether it is a self-drive car or a taxi. Until then it is not shown anywhere. |

Vehicle photos are in `public/photos/` (WebP, metadata stripped). Each `image` has `src`, `width`, `height` and plain `alt`; set `representative: true` only for a photo that is not the business's own vehicle. Files with "taxi" in the name go on taxi cards only. Never use `ertiga-taxi-white-angle` on a taxi card (it shows a self-drive plate).

## 4. Photos: `src/data/photos.ts`

| Line | Item | What is needed |
| ---- | ---- | -------------- |
| 19 | `hero: null` | One real photo showing several of the business's own vehicles together. Not rendered until set (no current photo shows that). |
| 20 | `shopFront: null` | Real photo of the shop front **with the board** (home page location section). Not rendered until set. |
| — | Inside of the shop | Real photo of the inside of the shop. No slot on the site yet; supply it and say where it should go. |

## 5. Booking form: `src/components/BookingForm.tsx`

| Line | Placeholder | What is needed |
| ---- | ----------- | -------------- |
| 46 | `My hotel [CONFIRM HOTEL DELIVERY]` | Confirm hotel delivery of self-drive vehicles. If not offered, remove the hotel option; if offered, remove the marker. |

## 6. General FAQs: `src/data/faqs.ts`

| Line | Placeholder | What is needed |
| ---- | ----------- | -------------- |
| 25 | `[DEPOSIT]` | Car deposit amount and how it is returned. |
| 29 | `[FUEL POLICY]` | Fuel rule for cars. |
| 33 | `[MIN AGE]` | Minimum age to rent a car. |
| 39 | `[AIRPORT DELIVERY CHARGE]` | Only shown when airport delivery is switched on. |
| 53 | `[HELMETS: CONFIRM]` | Whether helmets come with scooters and bikes (how many, any charge). |
| 57 | `[AREA LIMITS]` | Where bikes may be ridden. |
| 61 | `[DEPOSIT]` | Scooter/bike deposit. |
| 81 | `[TOLLS]`, `[PARKING]` | Whether taxi fares include tolls and parking. |
| 85 | `[NIGHT CHARGE]` | Night charge for taxis, if any. |
| 101 | `[PAYMENT TIMING]` | When the customer pays (advance, at pickup, at return). |
| 105 | `[CANCELLATION RULES]` | Short answer on cancelling. |

## 7. Rental terms: `src/app/rental-terms/page.tsx`

| Line | Placeholder | What is needed |
| ---- | ----------- | -------------- |
| 47 | `[DEPOSIT]` | Deposit amounts and refund of deposit. |
| 50 | `[FUEL POLICY]` | Fuel rule (same level, full to full, etc.). |
| 53 | `[LATE RETURN FEE]` | Charge for late return. |
| 56 | `[DAMAGE POLICY]` | Who pays for damage, how it is assessed. |
| 59 | `[FINES POLICY]` | Who pays traffic fines and challans issued during the rental. |
| 62 | `[MIN AGE]` | Minimum age for cars and for two-wheelers. |
| 65 | `[AREA LIMITS]` | Whether vehicles may leave Goa, any no-go areas. |

## 8. Taxi pages: `src/data/taxi-pages.ts` and `src/components/TaxiTemplates.tsx`

| File:line | Placeholder | What is needed |
| --------- | ----------- | -------------- |
| TaxiTemplates.tsx:19–22 | `[TOLLS]`, `[PARKING]`, `[WAITING]`, `[NIGHT CHARGE]` | What taxi fares include (shown on Sedan, Ertiga and Innova pages). |
| taxi-pages.ts:51 | Sedan `[SEATS]` | Seats. |
| taxi-pages.ts:52 | `[LUGGAGE: SEDAN]` | How much luggage fits. |
| taxi-pages.ts:53 | `[AC: CONFIRM]` | Air conditioning. |
| taxi-pages.ts:82 | Ertiga `[SEATS]` | Seats. |
| taxi-pages.ts:83 | `[CHILD SEAT: CONFIRM]` | Child seat available? |
| taxi-pages.ts:84 | `[LUGGAGE: ERTIGA]` | Luggage space with a full family. |
| taxi-pages.ts:113 | Innova `[SEATS]` | Seats. |
| taxi-pages.ts:115 | `[NIGHT CHARGE]` | Late-night Mopa pickup charge. |

## 9. Trip pages (switched off): `src/data/trip-pages.ts`

Fill these in before enabling a trip in `src/config/trips.ts`.

| Line | Placeholder | What is needed |
| ---- | ----------- | -------------- |
| 40 | `[NORTH GOA STOPS]` | Stops on the North Goa tour. |
| 47 | `[SOUTH GOA STOPS]` | Stops on the South Goa tour. |
| 52, 79, 106 | `[DURATION]`, `[PICKUP AREAS]`, `[WHAT'S INCLUDED]` | For each trip. |
| 55 | `[CONFIRM: NORTH AND SOUTH IN ONE DAY]` | Answer. |
| 56 | `[WHAT'S INCLUDED]` | Are entry tickets included? |
| 57 | `[CONFIRM: CHANGING STOPS]` | Can stops change on the day? |
| 74, 83 | `[DROP POINT: CONFIRM]` | Where the Dudhsagar taxi stops and how visitors continue. Do not add permit claims without checking. |
| 82 | `[SEASON: CONFIRM]` | When the Dudhsagar trip runs. |
| 84 | `[WHAT TO BRING]` | Advice for Dudhsagar. |
| 100, 109 | `[DESTINATIONS]` | Outstation destinations. |
| 101 | `[CONFIRM: ONE-WAY AND RETURN]` | Trip types offered outstation. |
| 110 | `[DRIVER ALLOWANCE]` | Driver food/stay on multi-day trips. |
| 111 | `[TOLLS]` | Interstate taxes and tolls in the quote? |

## 10. Other pages

| File:line | Placeholder | What is needed |
| --------- | ----------- | -------------- |
| `src/app/about/page.tsx:35` | `[OWNER STORY]` | A few sentences from the owner. No invented years or counts. |
| `src/app/airport-pickup-goa/page.tsx:48` | `[MEETING POINT]` | Where the driver meets arriving passengers. |
| `src/app/airport-pickup-goa/page.tsx:49` | `[FLIGHT DELAY POLICY]` | What happens when a flight is late. |
| `src/app/airport-pickup-goa/page.tsx:53, 105` | `[AIRPORT DELIVERY CHARGE]` | Only shown when airport delivery is switched on. |
| `src/app/bike-rental-goa/page.tsx:61` | `[HELMETS: CONFIRM]` | Same as the helmet FAQ. |
| `src/app/contact/page.tsx:62, 71` | `[GOOGLE MAPS LINK]`, `[GOOGLE REVIEWS LINK]` | Set in `src/config/site.ts` (section 1). |
| `src/app/privacy-policy/page.tsx:88` | `[DATA SHARING: CONFIRM]` | Who personal data may be shared with (e.g. traffic police for fines). Have it checked. |
| `src/app/terms/page.tsx:50` | `[PAYMENT TIMING]` | When payment is due. |
| `src/app/terms/page.tsx:55` | `[TAXI FARE TERMS]` | What a taxi fare includes. |
| `src/app/terms/page.tsx:60` | `[LIABILITY: CONFIRM]` | Limits of responsibility. Have it checked by a lawyer. |
| `src/app/terms/page.tsx:72` | `[CONFIRM: courts in Goa]` | Which courts handle disputes. |
| `src/app/cancellation-refund-policy/page.tsx:36` | `[CANCELLATION RULES]` | Notice periods and charges, for rentals and taxis. |
| `src/app/cancellation-refund-policy/page.tsx:40` | `[REFUND TIMELINE]` | How long refunds take. |

## 11. Legal review

The privacy policy, terms and cancellation pages are written in plain English from the facts given. They are not legal advice.
Have them checked before launch. Update `src/config/legal.ts` (`LEGAL_LAST_UPDATED`) whenever a policy changes.
