import Link from "next/link";
import type { ReactNode } from "react";
import { trackAttrs, type TrackEvent } from "@/lib/links";
import { PlaceholderImage } from "./PlaceholderImage";

type Props = {
  title: string;
  description: string;
  /** Short service key sent to the dataLayer, e.g. "self_drive_car". */
  service: string;
  cta: {
    href: string;
    label: string;
    /** Set when the CTA is a WhatsApp or call link, so the click is tracked. */
    track?: TrackEvent;
  };
  icon?: ReactNode;
};

export function ServiceCard({ title, description, service, cta, icon }: Props) {
  const external = cta.href.startsWith("http");
  const ctaClass =
    "mt-4 inline-flex min-h-11 items-center font-semibold text-navy underline decoration-plate decoration-2 underline-offset-4 hover:decoration-navy";
  return (
    <article className="flex flex-col rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <PlaceholderImage alt={title} aspect="aspect-[16/9]" />
      <h3 className="mt-4 flex items-center gap-2 text-xl font-bold text-navy">
        {icon}
        {title}
      </h3>
      <p className="mt-2 flex-1 text-ink">{description}</p>
      {external ? (
        <a
          href={cta.href}
          target="_blank"
          rel="noopener noreferrer"
          className={ctaClass}
          {...(cta.track ? trackAttrs(cta.track, "ServiceCard", service) : {})}
        >
          {cta.label}
        </a>
      ) : (
        <Link href={cta.href} className={ctaClass}>
          {cta.label}
        </Link>
      )}
    </article>
  );
}
