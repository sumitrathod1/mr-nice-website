# Mr. Nice Car & Bike Rentals Goa — website

Self-drive car and bike rental and taxi, Nerul, Goa.
Next.js 16 (App Router) + TypeScript + Tailwind CSS 4. Every page is static. There are no API routes, no Server Actions and no database.
The booking form builds a WhatsApp message in the browser. Nothing is sent to or stored by the website.

## Where to change things

| What | File |
| ---- | ---- |
| Business name, address, phone, WhatsApp, hours, payment, map coordinates | `src/config/site.ts` (`BUSINESS`) |
| Domain (canonical URLs, sitemap, robots, JSON-LD, proxy) | `src/config/site.ts` (`SITE_URL`) |
| Turn the taxi service on or off | `src/config/site.ts` (`TAXI_ENABLED`) |
| Self-drive delivery at the airports (off until confirmed) | `src/config/site.ts` (`AIRPORT_SELF_DRIVE_DELIVERY`) |
| Contact email, Google Maps and Google reviews links | `src/config/site.ts` (`BUSINESS.email`, `GOOGLE_MAPS_URL`, `EXTERNAL_LINKS`) |
| Taxi trip pages on/off (North/South Goa tours, Dudhsagar, outstation) | `src/config/trips.ts` |
| Sightseeing tour content (stops, pickup, not included, FAQs) | `src/data/tour-pages.ts` |
| Header and footer menus | `src/config/nav.ts` |
| "Last updated" date on policy pages | `src/config/legal.ts` |
| Google Tag Manager ID | `src/config/site.ts` (`GTM_ID`) |
| Vehicles (car models and categories, seats, prices, photos) | `src/data/vehicles.ts` |
| FAQs (grouped: self-drive, bikes, taxi, booking) | `src/data/faqs.ts` |
| Sedan / Ertiga / Innova page text | `src/data/taxi-pages.ts` |
| Trip page text | `src/data/trip-pages.ts` |
| Hero and shop-front photos | `src/data/photos.ts` |
| Pages listed in the sitemap | `src/config/routes.ts` |
| Colours | `src/app/globals.css` (`@theme`) |

Never type the business name, address or phone directly into a page. Always import them from `src/config/site.ts`.
All missing content is listed in `CONTENT-TODO.md`.

### Switches

- `TAXI_ENABLED = false` removes everything taxi: the taxi pages (they return 404), the Taxi menu and footer column, the taxi service card, the Taxi tab in the booking form, taxi FAQs, taxi wording in titles and descriptions, and the taxi pages in the sitemap. The airport page also disappears unless airport self-drive delivery is on.
- `AIRPORT_SELF_DRIVE_DELIVERY = false` (the default until confirmed): the self-drive pickup places are only the shop and a hotel, and no page claims airport delivery of self-drive vehicles. The home "Airport taxi" card and the airport page cover taxi transfers only. Set it to `true` to add the airport options and the self-drive section of the airport page.
- Trips in `src/config/trips.ts`: a trip with `enabled: false` returns 404 and is left out of the sitemap, menu and footer. The North and South Goa sightseeing tours are on (template `TourPage` in `src/components/TaxiTemplates.tsx`); Dudhsagar and outstation are off until the owner confirms them. `/taxi-service-goa/goa-sightseeing/` redirects (301) to the North Goa tour via `redirects()` in `next.config.ts`.

New taxi pages: call `requireTaxi()` (or `requireTrip(slug)`) from `src/lib/taxi.ts` at the top of the page and add the route to `src/config/routes.ts` with `taxi: true`.

### Pages

`/`, `/self-drive-car-rental-goa/`, `/bike-rental-goa/`, `/taxi-service-goa/` (+ `sedan/`, `ertiga/`, `innova/`, and the trip pages when enabled), `/airport-pickup-goa/`, `/fleet/`, `/rental-terms/`, `/faq/`, `/about/`, `/contact/`, `/privacy-policy/`, `/terms/`, `/cancellation-refund-policy/`.
Every page uses `pageMetadata()` (the build fails if a title is over 60 or a description over 155 characters) and `Breadcrumbs`.

## Run locally

Needs Node.js 22 or newer.

```bash
npm install
npm run dev          # development, http://localhost:3000
npm run check        # type check + lint + production build
```

Run the production build exactly as Docker does:

```bash
npm run build
# copy static files next to the standalone server (Docker does this for you)
cp -r .next/static .next/standalone/.next/static
cp -r public .next/standalone/public
npm run start:standalone   # http://localhost:3000
```

On localhost you will see `X-Robots-Tag: noindex, nofollow` on every response, and GTM does not load. This is on purpose (see below).

## Deploy on Easypanel

1. Push this folder to a Git repository (GitHub, GitLab, etc.).
2. In Easypanel: **Create service → App**.
3. **Source**: connect the repository and branch.
4. **Build**: choose **Dockerfile** (path `Dockerfile`). No build arguments or environment variables are needed.
5. **Domains**: add both `www.yourdomain.com` and `yourdomain.com`, both pointing to port **3000**, with HTTPS on.
   The app itself sends the bare domain to `https://www.yourdomain.com` with a 301.
6. In your DNS, point both `yourdomain.com` and `www.yourdomain.com` to the Easypanel server (A record, or CNAME for `www`).
7. Deploy. Check `https://www.yourdomain.com/robots.txt` and `/sitemap.xml`.

Before the first deploy, set `SITE_URL` and `GTM_ID` in `src/config/site.ts`.

### Docker by hand

```bash
docker build -t mr-nice-website .
docker run -p 3000:3000 mr-nice-website
```

The image is `node:22-alpine`, runs as a non-root user and starts with `node server.js` (Next.js standalone output). It includes `sharp` for image optimisation.

## How host handling works (`src/proxy.ts`)

Next.js 16 renamed `middleware.ts` to `proxy.ts`. The proxy reads `x-forwarded-host` first (set by Easypanel/Traefik), then `host`.

- Bare domain (`yourdomain.com`) → 301 to `https://www.yourdomain.com` with the same path and query.
- Any other host that is not `www.yourdomain.com` (localhost, server IP, Easypanel's `*.easypanel.host` preview URL) → page is served with `X-Robots-Tag: noindex, nofollow`, so Google never indexes a duplicate.

## Tracking

Only Google Tag Manager is in the code (no GA4 or Ads tags). It loads only when the page host equals the `SITE_URL` host, or when the URL contains `gtm_debug` (GTM preview mode). The GTM `<noscript>` iframe is left out on purpose, because it cannot check the host.

Events pushed to `window.dataLayer` (set up triggers for these in GTM as **Custom Event**):

| `event` | When | Other keys |
| ------- | ---- | ---------- |
| `whatsapp_click` | Any WhatsApp link or button is clicked | `service`, `vehicle`, `location` |
| `call_click` | Any phone link or button is clicked | `service`, `vehicle`, `location` |
| `booking_form_submit` | The booking form is sent to WhatsApp | `service`, `vehicle`, `location` |

`location` is the component name (`Header`, `Hero`, `MobileCallBar`, `ServiceCard`, `Footer`, `Location`, `BookingForm`...). Names, phone numbers and dates are never pushed.
Links are tracked through `data-track` attributes (see `trackAttrs()` in `src/lib/links.ts`), so they need no client JavaScript of their own.

WhatsApp and call links open in the same tab, so the page can unload right away. To keep the GTM hit, the click tracker (and the booking form, via `pushAndNavigate()` in `src/lib/track.ts`) pushes the event with `eventCallback` and `eventTimeout: 600` and navigates inside the callback. A fallback timer navigates anyway if GTM is not loaded or never calls back, so the visitor is never stuck. Ctrl/Cmd/middle clicks are tracked but not intercepted. Without JavaScript the links still work as normal links.

FAQPage schema only includes questions whose answer is real text. Answers that still contain a `[PLACEHOLDER]` are shown on the page but left out of the schema.

## SEO

- Each page sets its title (≤ 60 characters), description (≤ 155), canonical URL and Open Graph through `pageMetadata()` in `src/lib/seo.ts`.
- JSON-LD: `AutoRental` on every page (root layout, `@id` = `SITE_URL/#business`), `BreadcrumbList` on inner pages (from the `Breadcrumbs` component), and `FAQPage` only where the `FAQ` component is shown. No review or rating schema.
- `sitemap.xml` and `robots.txt` are generated from `SITE_URL` (`src/app/sitemap.ts`, `src/app/robots.ts`).
- URLs end with `/` (`trailingSlash: true`).

## Design notes

- Colours: navy `#0B2545`, plate yellow `#F5C518`, background `#FAFAF7`, text `#1F2937`, WhatsApp green `#25D366` (WhatsApp buttons only).
- WhatsApp buttons use dark text (`#062A14`, contrast 7.85:1), because white text on `#25D366` is only 1.98:1 and fails WCAG AA.
- System fonts only (no web fonts).
- Self-drive cars: one entry per model, grouped Hatchback / SUV / 7-seater / Premium. `src/components/VehicleList.tsx` renders the groups with filter chips (radio buttons filtered by CSS `:has`, no extra JavaScript). Each card has "Rates on WhatsApp" and "Book": on the car page Book scrolls to the form and selects the car; elsewhere it links to `/self-drive-car-rental-goa/?vehicle=<id>#book`.
- Bikes and scooters: one entry per model (Honda Activa 6G, Honda Dio, Yamaha Fascino 125, Royal Enfield), with All / Scooters / Bikes chips from the same `VehicleList`. Cards show the type (Scooter or Bike), "Rates on WhatsApp" and "Book" (on other pages it links to `/bike-rental-goa/?vehicle=<id>#book`).
- Taxi capacity (owner confirmed): Sedan up to 4, Ertiga up to 6, Innova up to 7, from `seats` in `src/data/vehicles.ts`. Shown on taxi cards, taxi pages and the tour pages; the booking form's taxi tab suggests a bigger taxi when the passenger count is over the chosen one's limit.
- Logo and icons: made by `node --no-warnings scripts/generate-brand-assets.mjs` from the owner's files in `D:\Rupesh\Images\Logo` (read only). It writes `public/logo/mr-nice-logo-white.{webp,png}` (header 44px / 52px from lg, footer 48px), `src/app/favicon.ico` (16/32/48), `src/app/icon.png` (512), `src/app/apple-icon.png` (180, opaque), and `src/app/opengraph-image.png` = `twitter-image.png` (1200x630, phone from `site.ts`). Re-run it if the logo or phone number changes. `pageMetadata()` names the share image explicitly so every page keeps it. Share-image URLs become absolute once `SITE_URL` has the real domain (`metadataBase`).
- Prices: none at launch (owner's decision). No prices, fares or deposit amounts anywhere. Self-drive cards show "Rates on WhatsApp"; a price per day appears only when `pricePerDay` is set in `src/data/vehicles.ts`. Taxi fare wording is `TAXI_FARE_TEXT` in `src/data/faqs.ts`.
- Photos: no stock images. Real vehicle photos are in `public/photos/`, set per vehicle in `src/data/vehicles.ts` (`image` with `src`, `width`, `height`, `alt`); vehicles without one show a `PlaceholderImage` ("Photo coming soon"). Real photo first: an AI image (`public/photos/ai/`) is used only when no real photo of that model exists (cars: Creta, Thar hardtop; scooters: Activa 6G, Dio), with `imageIsAI: true`, a visible "Representative image" badge and alt text ending "(representative image)". Never a taxi (yellow-plate) photo on a self-drive card. Home service cards reuse vehicle photos (Self-drive cars: the red Thar; Bikes & scooters: the Royal Enfield; Taxi: the Ertiga); the airport card keeps its SVG icon. Only the first image on each page loads eagerly with high fetch priority; the rest lazy-load. The hero and shop-front photos are not rendered at all until set in `src/data/photos.ts`. Mark any picture that is not a real photo of this business as representative, so it shows a "Representative image" label.
- Menus use native `<details>`/`<summary>`: they open on click, Enter and Space without JavaScript. A tiny inline script in `Header.tsx` closes other menus, closes on outside click and Escape, and closes the menu after a link is chosen.
