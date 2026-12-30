import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { MAIN_NAV, isGroup } from "@/config/nav";
import { BUSINESS, nameBesideLogo } from "@/config/site";
import { WhatsAppButton } from "./ContactButtons";
import { ChevronDownIcon, MenuIcon } from "./Icons";

/**
 * Menus use native <details>/<summary>: they open on click, Enter and Space
 * with no JavaScript. A tiny inline script adds the extras: only one menu open
 * at a time, close on outside click, on Escape and after a link is chosen.
 */
const menuScript = `
(function () {
  var sel = "details[data-nav-menu]";
  function closeAll(except) {
    document.querySelectorAll(sel + "[open]").forEach(function (d) { if (d !== except) d.removeAttribute("open"); });
  }
  document.addEventListener("toggle", function (e) {
    var d = e.target;
    if (d && d.matches && d.matches(sel) && d.open) closeAll(d);
  }, true);
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest(sel + " a")) { closeAll(null); return; }
    if (!t.closest(sel)) closeAll(null);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var open = document.querySelector(sel + "[open]");
    if (!open) return;
    open.removeAttribute("open");
    var s = open.querySelector("summary");
    if (s) s.focus();
  });
})();`;

const summaryBase = "flex cursor-pointer list-none items-center gap-1 rounded-md px-3 py-2 hover:text-plate";

const besideLogo = nameBesideLogo();

export function Header() {
  return (
    <header className="relative z-30 bg-navy text-white">
      <div className="container-page flex items-center justify-between gap-3 py-3">
        {/* Logo: 44px tall on phones, 52px from lg. The alt carries the full name; the small
            text beside it shows the rest of the name ("Car & Bike Rentals Goa"; two lines on
            phones, which keeps the header on one row at 360px). It is hidden from screen
            readers so the link is not read twice. */}
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Image
            src="/logo/mr-nice-logo-white.webp"
            alt={BUSINESS.name}
            width={145}
            height={52}
            sizes="(min-width: 1024px) 145px, 123px"
            loading="eager"
            fetchPriority="high"
            className="h-11 w-auto lg:h-13"
          />
          <span aria-hidden="true" className="max-w-24 text-xs font-semibold uppercase leading-tight tracking-wide text-plate sm:max-w-none sm:text-sm">
            {besideLogo}
          </span>
        </Link>

        {/* Desktop menu */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 text-sm font-medium">
            {MAIN_NAV.map((item) =>
              isGroup(item) ? (
                <li key={item.label} className="relative">
                  <details data-nav-menu className="group">
                    <summary className={summaryBase}>
                      {item.label}
                      <ChevronDownIcon className="h-4 w-4 transition-transform group-open:rotate-180" />
                    </summary>
                    <ul className="absolute left-0 top-full z-40 mt-2 min-w-56 rounded-lg bg-white py-2 text-ink shadow-lg ring-1 ring-black/10">
                      {item.items.map((link) => (
                        <li key={link.href}>
                          <Link href={link.href} className="block px-4 py-2 hover:bg-gray-100 hover:text-navy">
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              ) : (
                <li key={item.href}>
                  <Link href={item.href} className="block rounded-md px-3 py-2 hover:text-plate">
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Phones already have WhatsApp in the sticky bottom bar. */}
          <div className="hidden sm:block">
            <WhatsAppButton location="Header" label="WhatsApp" tone="yellow" className="!min-h-11 !px-4 !py-2 text-sm" />
          </div>

          {/* Mobile menu: one button, full-width panel */}
          <details data-nav-menu className="group lg:hidden">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-lg border border-white/40 px-3 py-2 text-sm font-semibold">
              <MenuIcon />
              <span className="group-open:hidden">Menu</span>
              <span className="hidden group-open:inline">Close</span>
            </summary>
            <nav
              aria-label="Main mobile"
              className="absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/15 bg-navy shadow-lg"
            >
              <div className="container-page grid gap-6 py-5 sm:grid-cols-2">
                {MAIN_NAV.map((item) =>
                  isGroup(item) ? (
                    <div key={item.label}>
                      <p className="text-sm font-bold uppercase tracking-wide text-plate">{item.label}</p>
                      <ul className="mt-2">
                        {item.items.map((link) => (
                          <li key={link.href}>
                            <Link href={link.href} className="block py-2 text-base hover:text-plate">
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null,
                )}
                <div>
                  <p className="text-sm font-bold uppercase tracking-wide text-plate">More</p>
                  <ul className="mt-2">
                    {MAIN_NAV.filter((i) => !isGroup(i)).map((link) =>
                      isGroup(link) ? null : (
                        <li key={link.href}>
                          <Link href={link.href} className="block py-2 text-base hover:text-plate">
                            {link.label}
                          </Link>
                        </li>
                      ),
                    )}
                  </ul>
                </div>
              </div>
            </nav>
          </details>
        </div>
      </div>
      <Script id="nav-menus" strategy="afterInteractive">
        {menuScript}
      </Script>
    </header>
  );
}
