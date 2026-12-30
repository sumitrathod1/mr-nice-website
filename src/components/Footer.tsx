import Image from "next/image";
import Link from "next/link";
import { FOOTER_NAV } from "@/config/nav";
import { BUSINESS, nameBesideLogo } from "@/config/site";
import { mapsHref, telHref, trackAttrs, whatsappHref } from "@/lib/links";

export function Footer() {
  return (
    <footer className="mt-16 bg-navy text-white">
      <div className="container-page grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="flex items-center gap-2">
            <Image
              src="/logo/mr-nice-logo-white.webp"
              alt={BUSINESS.name}
              width={134}
              height={48}
              sizes="134px"
              className="h-12 w-auto"
            />
            <span aria-hidden="true" className="max-w-32 text-sm font-semibold uppercase leading-tight tracking-wide text-plate">
              {nameBesideLogo()}
            </span>
          </p>
          <address className="mt-3 not-italic leading-relaxed text-white/90">
            {BUSINESS.streetAddress}
            <br />
            {BUSINESS.locality}, {BUSINESS.region} {BUSINESS.postalCode}
            <br />
            {BUSINESS.countryName}
          </address>
          <ul className="mt-3 space-y-1 text-white/90">
            <li>
              Phone:{" "}
              <a href={telHref} className="underline hover:text-plate" {...trackAttrs("call_click", "Footer")}>
                {BUSINESS.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={whatsappHref()} className="underline hover:text-plate" {...trackAttrs("whatsapp_click", "Footer")}>
                Chat on WhatsApp
              </a>
            </li>
            <li>Hours: {BUSINESS.hours}</li>
            <li>Payment: {BUSINESS.paymentAccepted}</li>
            <li>
              <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="text-plate underline">
                Open in Google Maps
              </a>
            </li>
          </ul>
        </div>
        {FOOTER_NAV.map((group) => (
          <nav key={group.label} aria-label={`Footer: ${group.label}`}>
            <p className="font-semibold">{group.label}</p>
            <ul className="mt-3 space-y-2 text-white/90">
              {group.items.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="underline hover:text-plate">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/15">
        <p className="container-page py-4 text-sm text-white/80">© {BUSINESS.name}</p>
      </div>
    </footer>
  );
}
