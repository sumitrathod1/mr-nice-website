import { telHref, trackAttrs, whatsappHref } from "@/lib/links";
import { ChatIcon, PhoneIcon } from "./Icons";

/**
 * Sticky Call | WhatsApp bar, phones only (hidden from the md breakpoint up).
 * Pure CSS, no client JS. The body gets matching bottom padding in globals.css
 * so the bar never covers content.
 */
export function MobileCallBar() {
  return (
    <div className="mobile-bar fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 shadow-[0_-2px_8px_rgba(0,0,0,0.12)] md:hidden">
      <a
        href={telHref}
        className="flex h-14 items-center justify-center gap-2 bg-plate font-semibold text-navy"
        {...trackAttrs("call_click", "MobileCallBar")}
      >
        <PhoneIcon />
        Call
      </a>
      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-14 items-center justify-center gap-2 bg-whatsapp font-semibold text-whatsapp-ink"
        {...trackAttrs("whatsapp_click", "MobileCallBar")}
      >
        <ChatIcon />
        WhatsApp
      </a>
    </div>
  );
}
