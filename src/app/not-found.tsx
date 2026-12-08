import Link from "next/link";
import { ArrowLeft, CalendarCheck, Leaf } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-ivory px-4 py-20">
      <div className="mx-auto max-w-xl rounded-3xl border border-forest/15 bg-white p-8 text-center shadow-sm sm:p-12">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-botanical text-forest">
          <Leaf className="h-7 w-7 text-gold" aria-hidden="true" />
        </span>

        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
          404 · Page Not Found
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-forest sm:text-5xl">
          Return to Calm Balance
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-charcoal/80 sm:text-base">
          The page you are looking for may have moved or is no longer
          available. You can return to the Amrutwell Ayurved home page or
          request a consultation below.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-forest/25 bg-ivory px-6 py-3 text-sm font-medium text-forest transition-colors hover:bg-botanical sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/book-consultation"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-forest-dark sm:w-auto"
          >
            <CalendarCheck className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>Book Consultation</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
