import type { Metadata } from "next";
import Link from "next/link";
import { CallButton, WhatsAppButton } from "@/components/ContactButtons";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="container-page py-14">
      <h1 className="text-3xl font-extrabold text-navy">Page not found</h1>
      <p className="mt-4 text-lg">This page does not exist. Go back to the home page or contact us.</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <WhatsAppButton location="NotFound" />
        <CallButton location="NotFound" />
      </div>
      <Link href="/" className="mt-6 inline-block font-semibold text-navy underline">
        Home page
      </Link>
    </section>
  );
}
