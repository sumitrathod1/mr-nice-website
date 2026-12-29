import type { Metadata } from "next";
import { BUSINESS, OG_IMAGE_ALT, absoluteUrl } from "@/config/site";

/**
 * The share image (src/app/opengraph-image.png). Named explicitly because a page that sets
 * its own `openGraph` would otherwise lose the image inherited from the root file.
 */
const OG_IMAGE = { url: "/opengraph-image.png", width: 1200, height: 630, type: "image/png", alt: OG_IMAGE_ALT };

type PageMetaInput = {
  /** Page title without the brand. The brand is appended. Total must stay ≤ 60 chars. */
  title: string;
  /** ≤ 155 characters. */
  description: string;
  /** Site path with trailing slash, e.g. "/contact/". */
  path: string;
  /** Set true for stub pages that should not be indexed yet. */
  noindex?: boolean;
};

/** Builds per-page metadata: title, description, canonical and Open Graph. */
export function pageMetadata({ title, description, path, noindex }: PageMetaInput): Metadata {
  const fullTitle = `${title} | ${BUSINESS.shortName}`;
  // Fail the build instead of shipping a title or description search engines will cut off.
  if (fullTitle.length > 60) throw new Error(`[seo] Title over 60 chars (${fullTitle.length}) on ${path}: ${fullTitle}`);
  if (description.length > 155) throw new Error(`[seo] Description over 155 chars (${description.length}) on ${path}`);
  const url = absoluteUrl(path);
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: BUSINESS.name,
      title: fullTitle,
      description,
      url,
      images: [OG_IMAGE],
    },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}
