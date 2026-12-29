import type { NextConfig } from "next";
import { isTripEnabled, tripPath } from "./src/config/trips";

const nextConfig: NextConfig = {
  output: "standalone",
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // The old single sightseeing page was split into North and South Goa tours.
    // 301 (not Next's default 308) as requested; only while the North Goa tour page is live.
    if (!isTripEnabled("north-goa-tour")) return [];
    return [{ source: "/taxi-service-goa/goa-sightseeing/", destination: tripPath("north-goa-tour"), statusCode: 301 }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
