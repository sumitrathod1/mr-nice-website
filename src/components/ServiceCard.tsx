import Link from "next/link";
import type { ReactNode } from "react";
import type { SitePhoto } from "@/data/photos";
import { Photo } from "./Photo";

type Props = {
  title: string;
  description: string;
  href: string;
  linkLabel: string;
  /** Small inline SVG icon, used until a real photo exists. */
  icon: ReactNode;
  /** Real photo. When set it replaces the icon. */
  photo?: SitePhoto | null;
  /** Only for the first image on screen. */
  priority?: boolean;
};

/** Photo widths: 1 / 2 / 3-4 columns inside the 1120px container, minus card padding. */
const SIZES = "(min-width: 1120px) 310px, (min-width: 1024px) 30vw, (min-width: 640px) 50vw, calc(100vw - 72px)";

/** Service summary that links to the service page. */
export function ServiceCard({ title, description, href, linkLabel, icon, photo, priority = false }: Props) {
  return (
    <article className="flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      {photo ? (
        <div className="mb-4">
          <Photo photo={photo} sizes={SIZES} aspect="aspect-[4/3]" priority={priority} />
        </div>
      ) : (
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-plate text-navy">{icon}</span>
      )}
      <h3 className="mt-3 text-xl font-bold text-navy">{title}</h3>
      <p className="mt-2 flex-1">{description}</p>
      <Link
        href={href}
        className="mt-4 inline-flex min-h-11 items-center font-semibold text-navy underline decoration-plate decoration-2 underline-offset-4 hover:decoration-navy"
      >
        {linkLabel}
      </Link>
    </article>
  );
}
