import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, Sparkles, Stethoscope } from "lucide-react";
import { createPageMetadata } from "@/config/seo";
import { hairScalpPageData } from "@/data/treatments";
import { PageBanner } from "@/components/layout/PageBanner";
import { Reveal, ImageMaskReveal } from "@/components/motion/MotionPrimitives";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = createPageMetadata({
  title: "Hair & Scalp Care",
  description:
    "Ayurvedic hair and scalp care consultations covering hair thinning, frizzy hair, dry scalp, dandruff, scalp psoriasis, folliculitis, and head lice concerns.",
  path: "/treatments/hair-scalp-care",
  keywords: [
    "Ayurvedic hair and scalp care",
    "Ayurvedic scalp psoriasis consultation",
    "Ayurvedic dandruff care",
    "hair thinning Ayurvedic consultation",
  ],
});

export default function HairScalpCarePage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Treatments", href: "/treatments" },
          { label: "Hair & Scalp Care" },
        ]}
        eyebrow={hairScalpPageData.eyebrow}
        heading={hairScalpPageData.heading}
        description={hairScalpPageData.intro}
      />

      {/* Cosmetic vs Medical Distinction */}
      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ImageMaskReveal className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-forest/12 bg-botanical shadow-md">
                <Image
                  src={hairScalpPageData.heroImage.src}
                  alt={hairScalpPageData.heroImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </ImageMaskReveal>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Reveal className="rounded-2xl border border-forest/15 bg-white p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-botanical text-forest">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-serif text-2xl font-semibold text-forest">
                  {hairScalpPageData.distinctionNotice.cosmeticTitle}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal/80">
                  {hairScalpPageData.distinctionNotice.cosmeticText}
                </p>
              </Reveal>

              <Reveal
                delay={0.08}
                className="rounded-2xl border border-gold/45 bg-white p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-forest text-gold">
                  <Stethoscope className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-serif text-2xl font-semibold text-forest">
                  {hairScalpPageData.distinctionNotice.medicalTitle}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal/80">
                  {hairScalpPageData.distinctionNotice.medicalText}
                </p>
              </Reveal>
            </div>
          </div>

          {/* 7 Hair & Scalp Concerns */}
          <div className="mt-14">
            <Reveal className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                Concerns We Address
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
                Personalised Evaluation for Hair &amp; Scalp
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                Every concern is approached realistically—without guaranteeing
                hair regrowth or permanent outcomes.
              </p>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {hairScalpPageData.concerns.map((concern, idx) => (
                <Reveal
                  key={concern.id}
                  delay={idx * 0.05}
                  className="flex flex-col justify-between rounded-2xl border border-forest/12 bg-white p-6 shadow-sm"
                >
                  <div>
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                        concern.requiresClinicalAssessment
                          ? "bg-forest/10 text-forest"
                          : "bg-botanical text-forest"
                      }`}
                    >
                      {concern.category}
                    </span>

                    <h3 className="mt-3 font-serif text-2xl font-semibold text-forest">
                      {concern.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-charcoal/80">
                      {concern.description}
                    </p>
                    <p className="mt-3 border-t border-forest/8 pt-3 text-xs leading-relaxed text-charcoal/75">
                      {concern.approachNote}
                    </p>
                  </div>

                  <div className="mt-5 pt-2">
                    <Link
                      href={`/book-consultation?category=Hair+%26+Scalp+Care&topic=${encodeURIComponent(
                        concern.name
                      )}`}
                      className="inline-flex items-center gap-2 rounded-full border border-forest/25 bg-ivory px-4 py-2 text-xs font-semibold text-forest transition-colors hover:bg-forest hover:text-white"
                    >
                      <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Book Hair &amp; Scalp Consultation</span>
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCta
        heading="Care for Your Hair & Scalp Comfortably"
        description="Schedule an evaluation to understand whether your concern calls for cosmetic nourishment or focused scalp assessment."
        whatsappMessage="Hello Amrutwell Ayurved, I would like to book a Hair & Scalp Care consultation."
      />
    </>
  );
}
