import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, Info, Check } from "lucide-react";
import { createPageMetadata } from "@/config/seo";
import { panchakarmaPageData } from "@/data/panchakarma";
import { PageBanner } from "@/components/layout/PageBanner";
import { Reveal, ImageMaskReveal } from "@/components/motion/MotionPrimitives";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = createPageMetadata({
  title: "Authentic Panchakarma",
  description:
    "Explore traditional Ayurvedic Panchakarma principles, the five classical procedures (Vamana, Virechana, Basti, Nasya, Raktamokshana), and why individual consultation comes first.",
  path: "/panchakarma",
  keywords: [
    "Authentic Panchakarma",
    "Vamana",
    "Virechana",
    "Basti",
    "Nasya",
    "Raktamokshana",
  ],
});

export default function PanchakarmaPage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Authentic Panchakarma" },
        ]}
        eyebrow={panchakarmaPageData.eyebrow}
        heading={panchakarmaPageData.heading}
        description={panchakarmaPageData.intro}
      />

      {/* Introduction & Therapy Setting */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ImageMaskReveal className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-forest/12 bg-botanical shadow-md">
                <Image
                  src={panchakarmaPageData.heroImage.src}
                  alt={panchakarmaPageData.heroImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </ImageMaskReveal>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                  Principles &amp; Individual Assessment
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
                  Why Individual Evaluation Precedes Every Procedure
                </h2>
              </Reveal>

              <div className="space-y-4">
                {panchakarmaPageData.principles.map((item, idx) => (
                  <Reveal
                    key={item.title}
                    delay={idx * 0.06}
                    className="rounded-2xl border border-forest/10 bg-white p-5"
                  >
                    <h3 className="font-serif text-xl font-semibold text-forest">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-charcoal/80">
                      {item.description}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Five Classical Procedures */}
      <section className="border-t border-forest/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Classical Ayurvedic Reference
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
              The Five Classical Panchakarma Procedures
            </h2>
          </Reveal>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-gold/45 bg-ivory p-4 text-sm leading-relaxed text-charcoal/85 sm:p-5">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
            <p>{panchakarmaPageData.classicalNotice}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {panchakarmaPageData.procedures.map((proc, idx) => (
              <Reveal
                key={proc.id}
                delay={idx * 0.06}
                className="flex flex-col justify-between rounded-2xl border border-forest/12 bg-ivory p-6 sm:p-7"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                    Procedure 0{idx + 1}
                  </span>
                  <h3 className="mt-1.5 font-serif text-3xl font-semibold text-forest">
                    {proc.sanskritName}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wide text-sage">
                    {proc.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/85">
                    {proc.summary}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                    {proc.traditionalRole}
                  </p>
                </div>

                <div className="mt-5 border-t border-forest/10 pt-4 text-xs font-medium text-forest">
                  {proc.considerationNote}
                </div>
              </Reveal>
            ))}

            {/* Vessels & Oils Editorial Card */}
            <Reveal
              delay={0.3}
              className="relative flex min-h-[280px] flex-col justify-end overflow-hidden rounded-2xl border border-forest/15 bg-forest p-7 text-white"
            >
              <Image
                src={panchakarmaPageData.vesselsImage.src}
                alt={panchakarmaPageData.vesselsImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover opacity-40"
              />
              <div className="relative z-10 space-y-3">
                <h3 className="font-serif text-2xl font-semibold text-white">
                  Confirm Suitability With Our Physician
                </h3>
                <p className="text-sm leading-relaxed text-ivory/85">
                  Every constitution is unique. Book a consultation to discuss
                  which procedures are offered and appropriate for you.
                </p>
                <Link
                  href="/book-consultation?category=Panchakarma"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-semibold text-charcoal hover:bg-[#d1b27b]"
                >
                  <CalendarCheck className="h-4 w-4 text-forest-dark" aria-hidden="true" />
                  <span>Book Panchakarma Consultation</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Preparation & Aftercare */}
      <section className="border-t border-forest/10 bg-botanical/55 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Three-Stage Care
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
              Preparation, Procedure &amp; Aftercare
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {panchakarmaPageData.phases.map((phase, idx) => (
              <Reveal
                key={phase.phase}
                delay={idx * 0.08}
                className="rounded-2xl border border-forest/12 bg-white p-6 sm:p-8 shadow-sm"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                  {phase.phase}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-forest">
                  {phase.title}
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-charcoal/80">
                  {phase.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordion
        items={panchakarmaPageData.faqs}
        heading="Panchakarma Questions"
        eyebrow="Informational Guidance"
        description="Key things to know before scheduling a traditional Panchakarma assessment."
      />

      <FinalCta
        heading="Discuss Whether Panchakarma Suits Your Needs"
        description="Begin with a calm, individual consultation to evaluate your constitution, comfort, and clinic availability."
        whatsappMessage="Hello Amrutwell Ayurved, I would like to book a consultation to discuss Panchakarma suitability and clinic availability."
      />
    </>
  );
}
