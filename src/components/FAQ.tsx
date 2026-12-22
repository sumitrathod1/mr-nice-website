import type { Faq } from "@/data/faqs";
import { faqSchema } from "@/lib/schema";
import { JsonLd } from "./JsonLd";

/**
 * FAQ list using native details/summary (no JS).
 * Also outputs FAQPage JSON-LD, so the schema only exists where the FAQ is visible.
 */
export function FAQ({ items }: { items: Faq[] }) {
  return (
    <>
      <div className="divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
        {items.map((f) => (
          <details key={f.question} className="group">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 font-semibold text-navy">
              {f.question}
              <span aria-hidden="true" className="text-xl leading-none transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="px-4 pb-4 text-ink">{f.answer}</p>
          </details>
        ))}
      </div>
      <JsonLd data={faqSchema(items)} />
    </>
  );
}
