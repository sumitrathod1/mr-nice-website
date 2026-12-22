import Link from "next/link";
import type { ReactNode } from "react";
import { SectionHeading } from "./SectionHeading";

/** Top of an inner page: H1, a short intro and optional buttons. */
export function PageIntro({ title, children, actions }: { title: string; children: ReactNode; actions?: ReactNode }) {
  return (
    <section className="container-page pb-4 pt-6 md:pt-10">
      <h1 className="max-w-3xl text-3xl font-extrabold leading-tight text-navy sm:text-4xl">{title}</h1>
      <div className="mt-4 max-w-2xl space-y-3 text-lg">{children}</div>
      {actions && <div className="mt-6">{actions}</div>}
    </section>
  );
}

/** A page section with an H2. `id` is used for in-page links. */
export function Section({
  id,
  title,
  intro,
  children,
  narrow = false,
}: {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
  narrow?: boolean;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="container-page py-8">
      <SectionHeading id={`${id}-title`} title={title} intro={intro} />
      <div className={narrow ? "max-w-3xl" : undefined}>{children}</div>
    </section>
  );
}

export type Step = { title: string; text: string };

/** Numbered steps. Each page passes its own wording. */
export function Steps({ steps }: { steps: Step[] }) {
  return (
    <ol className="grid gap-4 md:grid-cols-3">
      {steps.map((step, i) => (
        <li key={step.title} className="rounded-xl border border-gray-200 bg-white p-5">
          <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-plate text-lg font-bold text-navy">
            {i + 1}
          </span>
          <h3 className="mt-3 text-lg font-bold text-navy">{step.title}</h3>
          <p className="mt-1">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

export type RelatedLink = { href: string; label: string; text: string };

/** Cards linking to related pages. */
export function RelatedLinks({ links }: { links: RelatedLink[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className="block h-full rounded-xl border border-gray-200 bg-white p-5 hover:border-navy">
            <span className="block text-lg font-bold text-navy underline decoration-plate decoration-2 underline-offset-4">{l.label}</span>
            <span className="mt-1 block">{l.text}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Label / value rows, e.g. "Tolls: [TOLLS]". */
export function DetailList({ items }: { items: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
      {items.map((i) => (
        <div key={i.label} className="grid gap-1 px-4 py-3 sm:grid-cols-3">
          <dt className="font-semibold text-navy">{i.label}</dt>
          <dd className="sm:col-span-2">{i.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Bulleted list in a white box. */
export function BulletBox({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-2 rounded-xl border border-gray-200 bg-white p-5 pl-10">{children}</ul>;
}

/** Long-form text block for policy pages: h2 sections with readable width. */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="container-page pb-8">
      <div className="max-w-3xl space-y-4 [&_a]:font-semibold [&_a]:text-navy [&_a]:underline [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-navy [&_h3]:mt-4 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-navy [&_li]:ml-6 [&_ul]:list-disc [&_ul]:space-y-2">
        {children}
      </div>
    </div>
  );
}
