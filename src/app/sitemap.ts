import type { MetadataRoute } from "next";
import { sitemapRoutes } from "@/config/routes";
import { absoluteUrl } from "@/config/site";

/** Built from src/config/routes.ts. Taxi pages drop out when TAXI_ENABLED is false. */
export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapRoutes().map((r) => ({
    url: absoluteUrl(r.path),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
