import Link from "next/link";
import { BUSINESS } from "@/config/site";
import { telHref, trackAttrs } from "@/lib/links";
import { PhoneIcon } from "./Icons";

const NAV = [
  { href: "/#services", label: "Services" },
  { href: "/#book", label: "Book" },
  { href: "/#location", label: "Location" },
  { href: "/contact/", label: "Contact" },
];

export function Header() {
  return (
    <header className="bg-navy text-white">
      <div className="container-page flex items-center justify-between gap-3 py-3">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold leading-tight sm:text-xl">
          <span aria-hidden="true" className="inline-block h-6 w-1.5 rounded-sm bg-plate" />
          {BUSINESS.name}
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-6 text-sm font-medium">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-plate">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={telHref}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg bg-plate px-3 py-2 text-sm font-semibold text-navy hover:bg-plate-dark sm:px-4"
          aria-label={`Call ${BUSINESS.phoneDisplay}`}
          {...trackAttrs("call_click", "Header")}
        >
          <PhoneIcon className="h-4 w-4" />
          <span>Call</span>
        </a>
      </div>
      <nav aria-label="Main mobile" className="border-t border-white/15 md:hidden">
        <ul className="container-page flex gap-5 overflow-x-auto py-2 text-sm font-medium">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="inline-block py-1 hover:text-plate">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
