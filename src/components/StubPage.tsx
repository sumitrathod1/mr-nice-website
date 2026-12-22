import Link from "next/link";
import { Breadcrumbs } from "./Breadcrumbs";

/** Temporary page body so footer links work until Phase 3. */
export function StubPage({ title, path }: { title: string; path: string }) {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: title, path },
        ]}
      />
      <section className="container-page py-10">
        <h1 className="text-3xl font-extrabold text-navy">{title}</h1>
        <p className="mt-4 text-lg">Coming in Phase 3.</p>
        <Link href="/" className="mt-6 inline-block font-semibold text-navy underline">
          Back to the home page
        </Link>
      </section>
    </>
  );
}
