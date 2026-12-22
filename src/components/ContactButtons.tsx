import { BUSINESS } from "@/config/site";
import { telHref, trackAttrs, whatsappHref } from "@/lib/links";
import { ChatIcon, PhoneIcon } from "./Icons";

type ButtonProps = {
  /** Component name sent to the dataLayer as "location". */
  location: string;
  service?: string;
  vehicle?: string;
  label?: string;
  className?: string;
};

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 py-3 text-base font-semibold transition-colors";

export function CallButton({ location, service, vehicle, label = "Call us", className = "" }: ButtonProps) {
  return (
    <a
      href={telHref}
      className={`${base} bg-plate text-navy hover:bg-plate-dark ${className}`}
      aria-label={`${label}: ${BUSINESS.phoneDisplay}`}
      {...trackAttrs("call_click", location, service, vehicle)}
    >
      <PhoneIcon />
      {label}
    </a>
  );
}

/**
 * WhatsApp link. Opens in the same tab; the click tracker pushes the GTM event
 * first and then navigates (see Analytics.tsx).
 * tone="green" (default) for page buttons, "yellow" for the header button.
 */
export function WhatsAppButton({
  location,
  service,
  vehicle,
  label = "WhatsApp us",
  className = "",
  message,
  tone = "green",
}: ButtonProps & { message?: string; tone?: "green" | "yellow" }) {
  const colours =
    tone === "yellow" ? "bg-plate text-navy hover:bg-plate-dark" : "bg-whatsapp text-whatsapp-ink hover:bg-whatsapp-dark";
  return (
    <a
      href={whatsappHref(message)}
      className={`${base} ${colours} ${className}`}
      {...trackAttrs("whatsapp_click", location, service, vehicle)}
    >
      <ChatIcon />
      {label}
    </a>
  );
}

/** WhatsApp + Call side by side (stacked on phones). */
export function ContactButtonPair({
  location,
  service,
  message,
  whatsappLabel = "Book on WhatsApp",
  callLabel = "Call us",
}: {
  location: string;
  service?: string;
  message?: string;
  whatsappLabel?: string;
  callLabel?: string;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <WhatsAppButton location={location} service={service} message={message} label={whatsappLabel} />
      <CallButton location={location} service={service} label={callLabel} />
    </div>
  );
}
