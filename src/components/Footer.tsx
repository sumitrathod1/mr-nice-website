import Link from "next/link";
import { BUSINESS } from "@/config/site";
import { mapsHref, telHref, trackAttrs, whatsappHref } from "@/lib/links";

const LEGAL = [
  { href: "/contact/", label: "Contact" },
  { href: "/privacy-policy/", label: "Privacy policy" },
  { href: "/terms/", label: "Terms" },
  { href: "/cancellation-refund-policy/", label: "Cancellation & refund policy" },
];

export function Footer() {
  return (
    <footer className="mt-16 bg-navy text-white">
      <div className="container-page grid gap-8 py-10 md:grid-cols-3">
        <div>
          <p className="text-lg font-bold">{BUSINESS.name}</p>
          <address className="mt-3 not-italic leading-relaxed text-white/90">
            {BUSINESS.streetAddress}
            <br />
            {BUSINESS.locality}, {BUSINESS.region} {BUSINESS.postalCode}
            <br />
            {BUSINESS.countryName}
          </address>
          <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-plate underline">
            Open in Google Maps
          </a>
        </div>
        <div>
          <p className="font-semibold">Contact</p>
          <ul className="mt-3 space-y-2 text-white/90">
            <li>
              Phone:{" "}
              <a href={telHref} className="underline hover:text-plate" {...trackAttrs("call_click", "Footer")}>
                {BUSINESS.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-plate"
                {...trackAttrs("whatsapp_click", "Footer")}
              >
                Chat on WhatsApp
              </a>
            </li>
            <li>Hours: {BUSINESS.hours}</li>
            <li>Payment: {BUSINESS.paymentAccepted}</li>
          </ul>
        </div>
        <nav aria-label="Footer">
          <p className="font-semibold">Information</p>
          <ul className="mt-3 space-y-2 text-white/90">
            {LEGAL.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="underline hover:text-plate">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/15">
        <p className="container-page py-4 text-sm text-white/80">© {BUSINESS.name}</p>
      </div>
    </footer>
  );
}
