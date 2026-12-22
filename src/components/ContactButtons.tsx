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

export function WhatsAppButton({
  location,
  service,
  vehicle,
  label = "WhatsApp us",
  className = "",
  message,
}: ButtonProps & { message?: string }) {
  return (
    <a
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} bg-whatsapp text-whatsapp-ink hover:bg-whatsapp-dark ${className}`}
      {...trackAttrs("whatsapp_click", location, service, vehicle)}
    >
      <ChatIcon />
      {label}
    </a>
  );
}
