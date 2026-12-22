import type { Metadata } from "next";
import { BUSINESS, absoluteUrl } from "@/config/site";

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
  if (process.env.NODE_ENV !== "production") {
    if (fullTitle.length > 60) console.warn(`[seo] Title over 60 chars (${fullTitle.length}): ${fullTitle}`);
    if (description.length > 155) console.warn(`[seo] Description over 155 chars (${description.length}): ${path}`);
  }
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
    },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}
