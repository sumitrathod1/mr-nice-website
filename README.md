# Mr. Nice Tours & Travels — website

Self-drive car and bike rental and taxi, Nerul, Goa.
Next.js 16 (App Router) + TypeScript + Tailwind CSS 4. Every page is static. There are no API routes, no Server Actions and no database.
The booking form builds a WhatsApp message in the browser. Nothing is sent to or stored by the website.

## Where to change things

| What | File |
| ---- | ---- |
| Business name, address, phone, WhatsApp, hours, payment, map coordinates | `src/config/site.ts` (`BUSINESS`) |
| Domain (canonical URLs, sitemap, robots, JSON-LD, proxy) | `src/config/site.ts` (`SITE_URL`) |
| Turn the taxi service on or off | `src/config/site.ts` (`TAXI_ENABLED`) |
| Google Tag Manager ID | `src/config/site.ts` (`GTM_ID`) |
| Vehicles (models, seats, prices, photos) | `src/data/vehicles.ts` |
| Home page FAQs | `src/data/faqs.ts` |
| Pages listed in the sitemap | `src/config/routes.ts` |
| Colours | `src/app/globals.css` (`@theme`) |

Never type the business name, address or phone directly into a page. Always import them from `src/config/site.ts`.
All missing content is listed in `CONTENT-TODO.md`.

### Taxi switch

`TAXI_ENABLED = false` removes the taxi service card, the Taxi tab in the booking form, the taxi FAQ, and "and taxi" in the H1 and page title.
For future taxi pages: call `requireTaxi()` from `src/lib/taxi.ts` at the top of the page (it returns a 404 when taxi is off), and add the route to `src/config/routes.ts` with `taxi: true` (it is then left out of the sitemap when taxi is off).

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

## SEO

- Each page sets its title (≤ 60 characters), description (≤ 155), canonical URL and Open Graph through `pageMetadata()` in `src/lib/seo.ts`.
- JSON-LD: `AutoRental` on every page (root layout, `@id` = `SITE_URL/#business`), `BreadcrumbList` on inner pages (from the `Breadcrumbs` component), and `FAQPage` only where the `FAQ` component is shown. No review or rating schema.
- `sitemap.xml` and `robots.txt` are generated from `SITE_URL` (`src/app/sitemap.ts`, `src/app/robots.ts`).
- URLs end with `/` (`trailingSlash: true`).

## Design notes

- Colours: navy `#0B2545`, plate yellow `#F5C518`, background `#FAFAF7`, text `#1F2937`, WhatsApp green `#25D366` (WhatsApp buttons only).
- WhatsApp buttons use dark text (`#062A14`, contrast 7.85:1), because white text on `#25D366` is only 1.98:1 and fails WCAG AA.
- System fonts only (no web fonts).
- Photos: no stock or AI images. `PlaceholderImage` shows "Photo coming soon". Pass `representative` for any picture that is not a real photo of this business.
