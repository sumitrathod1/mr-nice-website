import type { Metadata, Viewport } from "next";
import { Analytics } from "@/components/Analytics";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MobileCallBar } from "@/components/MobileCallBar";
import { BUSINESS, SITE_URL } from "@/config/site";
import { autoRentalSchema } from "@/lib/schema";
import "./globals.css";

/**
 * Base for absolute Open Graph / Twitter image URLs (src/app/opengraph-image.png).
 * Undefined while SITE_URL still holds the [DOMAIN] placeholder, which is not a valid URL.
 */
function siteBase(): URL | undefined {
  try {
    return new URL(SITE_URL);
  } catch {
    return undefined;
  }
}

export const metadata: Metadata = {
  metadataBase: siteBase(),
  applicationName: BUSINESS.name,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0B2545",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-plate focus:px-4 focus:py-2 focus:font-semibold focus:text-navy"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileCallBar />
        <JsonLd data={autoRentalSchema()} />
        <Analytics />
      </body>
    </html>
  );
}
