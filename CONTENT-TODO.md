# Content to supply

Every placeholder on the site is listed here. Nothing below was invented: each item needs a real answer from the owner.
Placeholders are shown on the page in `[SQUARE BRACKETS]`. Search the code for `[` to find them.

FAQ answers that still contain a placeholder are shown on the page but are **left out of the FAQPage schema** until real text replaces them.
Line numbers are as of Phase 3 (vehicle photos and launch pricing decision added).

## Pricing at launch (decided)

**No prices, fares or deposit amounts are shown anywhere on the site at launch.** Rates and the deposit amount are given on call or WhatsApp.

- Self-drive cards show a "Rates on WhatsApp" button (message: "Hi, please share the rate for <model or category>, dates: "). A price per day appears only if `pricePerDay` is set in `src/data/vehicles.ts`; no code change is needed to add prices later.
- Taxi pages say: "Fares depend on the trip. Send your pickup, drop and date on WhatsApp for a quote." (`TAXI_FARE_TEXT` in `src/data/faqs.ts`).
- The remaining placeholders below that touch money (`[TOLLS]`, `[PARKING]`, `[WAITING]`, `[NIGHT CHARGE]`, `[LATE RETURN FEE]`, `[DRIVER ALLOWANCE]`, helmet charge) should be answered as rules or included / not included, **without amounts**, while this decision stands.

| File:line | Item | What is needed |
| --------- | ---- | -------------- |
| `src/app/rental-terms/page.tsx`:46–51 | Deposit refund timing | Confirm with the owner **when** the deposit is returned (at return, or within a set time after the check). The page now says only that it is returned when the vehicle comes back and is checked. |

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
| 22–33 | north-goa-tour, south-goa-tour, `enabled: true` | Live (owner's tour text). Content: `src/data/tour-pages.ts` (section 9a). The old `/taxi-service-goa/goa-sightseeing/` URL now redirects (301) to the North Goa tour (`next.config.ts`). |
| 34 | dudhsagar-trip `[UNCONFIRMED]`, `enabled: false` | Confirm the trip is offered, then set `enabled: true`. Page content: `src/data/trip-pages.ts` (section 9). |
| 35 | outstation-taxi `[UNCONFIRMED]`, `enabled: false` | Same. |

## 3. Vehicles: `src/data/vehicles.ts`

Self-drive cars are listed **by model** (owner's list), grouped as Hatchback, SUV, 7-seater and Premium with filter chips on `/self-drive-car-rental-goa/` and `/fleet/`. Seats are the manufacturer's standard for each model. Transmission and fuel are `null` (not shown). Two-wheelers are also listed by model (Honda Activa 6G, Honda Dio, Yamaha Fascino 125, Royal Enfield) with All / Scooters / Bikes chips on `/bike-rental-goa/` and `/fleet/`; cards show the type (Scooter or Bike) only, no engine details. Taxi passenger limits are confirmed by the owner: Sedan up to 4, Ertiga up to 6, Innova up to 7 (`seats` on the taxi entries).

| Line | Item | What is needed |
| ---- | ---- | -------------- |
| 70–91 | Seats per car model | Standard seats are shown (Swift, Baleno, Creta, Taisor 5; Thar hardtop/convertible 4; MINI Cooper 4; Ertiga, Innova Crysta, Innova Hycross, Fortuner 7). Confirm the variants: Innova Crysta and Hycross also come as 8-seaters. |
| 70–91 | `transmission: null`, `fuel: null` | Optional: Manual/Automatic and Petrol/Diesel per model. Shown on the card once set. |
| 70–102 | `pricePerDay: null` | Decided: no prices at launch, so keep `null` (card shows "Rates on WhatsApp"). Set a number later to show "₹… per day". |
| 76–77 | Toyota Taisor: `image: null` | A real photo of the Taisor. The garlanded white Toyota (`public/photos/toyota-white-garland-front.webp`) looks like one: confirm its model and that it is a self-drive car, then use it here. |
| 74–75 | Hyundai Creta: AI image (`public/photos/ai/hyundai-creta-ai.webp`) | A real photo of the Creta, to replace the representative image. |
| 80–81 | Thar (hardtop): AI image (`public/photos/ai/mahindra-thar-hardtop-ai.webp`) | A real photo of the hardtop Thar, to replace the representative image. |
| 94–95 | Honda Activa 6G: AI image (`public/photos/ai/honda-activa-ai.webp`) | A real photo of the Activa, to replace the representative image. |
| 96–97 | Honda Dio: AI image (`public/photos/ai/honda-dio-ai.webp`) | A real photo of the Dio, to replace the representative image. |
| 98–100 | Yamaha Fascino 125: real photo `yamaha-scooter-red-front` | The photo looks like a Fascino. Confirm it is the 125 and is rented out self-drive. If not, set `image: null` (the unused AI image is still in `D:\Rupesh\Images\self-drive\yamaha-fascino.webp`). |
| 101–102 | Royal Enfield: real photo `royal-enfield-classic-red-side` | Named just "Royal Enfield": the photo shows a Classic but not clearly a 350. Confirm the model (Classic 350?) and rename it. |
| 105 | Taxi Sedan: `image: null` | A real photo of the sedan taxi. Placeholder shows until set. |

Photo rules:
- **Real photo first.** An AI image (`public/photos/ai/`) is used only when no real photo of that model exists. Every AI image has `imageIsAI: true`, shows a "Representative image" badge on the card, and its alt text ends "(representative image)". Replace each one as soon as a real photo arrives.
- Real photos are in `public/photos/` (WebP, metadata stripped). Each `image` has `src`, `width`, `height` and plain `alt`.
- **Never a taxi (yellow-plate) photo on a self-drive card.** `ertiga-taxi-white-angle` has a black self-drive plate: it is used for the self-drive Ertiga only, never on a taxi card. Taxi cards use `ertiga-taxi-garland-front` and `innova-crysta-taxi-front`.
- `public/photos/thar-red-side-angle.webp` is a copy with the windscreen registration sticker and a plate reflection on the door blurred (the source file is unchanged). `thar-red-front` is still not used (a background taxi's plate is partly legible).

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

The form no longer asks for the customer's name (WhatsApp already shows who sent the message); the WhatsApp message has no "Name" line.

## 6. General FAQs: `src/data/faqs.ts`

| Line | Placeholder | What is needed |
| ---- | ----------- | -------------- |
| 43 | `[FUEL POLICY]` | Fuel rule for cars. |
| 47 | `[MIN AGE]` | Minimum age to rent a car. |
| 53 | `[AIRPORT DELIVERY CHARGE]` | Only shown when airport delivery is switched on. |
| 67 | `[HELMETS: CONFIRM]` | Whether helmets come with scooters and bikes (how many; whether extra, no amount). |
| 71 | `[AREA LIMITS]` | Where bikes may be ridden. |
| 98 | `[TOLLS]`, `[PARKING]` | Whether taxi fares include tolls and parking (no amounts). |
| 102 | `[NIGHT CHARGE]` | Whether taxis have a night charge (no amount). |
| 118 | `[PAYMENT TIMING]` | When the customer pays (advance, at pickup, at return). |
| 122 | `[CANCELLATION RULES]` | Short answer on cancelling. |

The cost and deposit questions are answered (rates on WhatsApp or call; refundable deposit, amount shared before booking) and are in the FAQPage schema.

## 7. Rental terms: `src/app/rental-terms/page.tsx`

| Line | Placeholder | What is needed |
| ---- | ----------- | -------------- |
| 53 | `[FUEL POLICY]` | Fuel rule (same level, full to full, etc.). |
| 56 | `[LATE RETURN FEE]` | The late-return rule (no amount while prices are hidden). |
| 59 | `[DAMAGE POLICY]` | Who pays for damage, how it is assessed. |
| 62 | `[FINES POLICY]` | Who pays traffic fines and challans issued during the rental. |
| 65 | `[MIN AGE]` | Minimum age for cars and for two-wheelers. |
| 68 | `[AREA LIMITS]` | Whether vehicles may leave Goa, any no-go areas. |

## 8. Taxi pages: `src/data/taxi-pages.ts` and `src/components/TaxiTemplates.tsx`

| File:line | Placeholder | What is needed |
| --------- | ----------- | -------------- |
| TaxiTemplates.tsx:20–23 | `[TOLLS]`, `[PARKING]`, `[WAITING]`, `[NIGHT CHARGE]` | What taxi fares include, as included / not included (no amounts). Shown on Sedan, Ertiga and Innova pages. |
| taxi-pages.ts:52 | `[LUGGAGE: SEDAN]` | How much luggage fits. |
| taxi-pages.ts:53 | `[AC: CONFIRM]` | Air conditioning. |
| taxi-pages.ts:83 | `[CHILD SEAT: CONFIRM]` | Child seat available? |
| taxi-pages.ts:84 | `[LUGGAGE: ERTIGA]` | Luggage space with a full family. |
| taxi-pages.ts:115 | `[NIGHT CHARGE]` | Whether a late-night Mopa pickup has a night charge (no amount). |

## 9. Trip pages (switched off): `src/data/trip-pages.ts`

Fill these in before enabling a trip in `src/config/trips.ts`.

| Line | Placeholder | What is needed |
| ---- | ----------- | -------------- |
| 42, 51 | `[DROP POINT: CONFIRM]` | Where the Dudhsagar taxi stops and how visitors continue. Do not add permit claims without checking. |
| 47, 74 | `[DURATION]`, `[PICKUP AREAS]`, `[WHAT'S INCLUDED]` | For each trip. |
| 50 | `[SEASON: CONFIRM]` | When the Dudhsagar trip runs. |
| 52 | `[WHAT TO BRING]` | Advice for Dudhsagar. |
| 68, 77 | `[DESTINATIONS]` | Outstation destinations. |
| 69 | `[CONFIRM: ONE-WAY AND RETURN]` | Trip types offered outstation. |
| 78 | `[DRIVER ALLOWANCE]` | Driver food/stay on multi-day trips. |
| 79 | `[TOLLS]` | Interstate taxes and tolls in the quote? |

## 9a. Sightseeing tours (live): `src/data/tour-pages.ts`

`/taxi-service-goa/north-goa-tour/` and `/taxi-service-goa/south-goa-tour/`. Stops, pickup/drop and "not included" are the owner's text, used as is. Pickup and drop for both tours: hotel or stay in North Goa (`TOUR_PICKUP_DROP`); Panjim is only a stop on the South Goa tour. Vehicle line shows the confirmed passenger limits. Tour timing (about 10 AM to 6 PM) is `TOUR_TIMING`. No prices: "Fare: send your hotel, date and group size on WhatsApp for a quote."

| Line | Placeholder | What is needed |
| ---- | ----------- | -------------- |
| 64 | North Goa tour, Not included: `[CONFIRM: tolls/parking]` | Whether tolls and parking are included in the tour fare (included / not included, no amounts). |
| 106 | South Goa tour, Not included: `[CONFIRM: tolls/parking]` | Same for the South Goa tour. |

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
