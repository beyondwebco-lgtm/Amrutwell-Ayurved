import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, Check, Sparkles } from "lucide-react";
import { createPageMetadata } from "@/config/seo";
import { cosmeticCarePageData } from "@/data/treatments";
import { PageBanner } from "@/components/layout/PageBanner";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = createPageMetadata({
  title: "Cosmetic Skin Care",
  description:
    "Personalised Ayurvedic cosmetic skin care consultations for acne, acne scars, hyperpigmentation, and melasma with realistic skincare goals.",
  path: "/treatments/cosmetic-care",
  keywords: [
    "Ayurvedic cosmetic care",
    "Ayurvedic acne consultation",
    "Ayurvedic melasma care",
    "Ayurvedic hyperpigmentation support",
  ],
});

export default function CosmeticCarePage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Treatments", href: "/treatments" },
          { label: "Cosmetic Care" },
        ]}
        eyebrow={cosmeticCarePageData.eyebrow}
        heading={cosmeticCarePageData.heading}
        description={cosmeticCarePageData.intro}
      />

      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-center gap-2.5 rounded-2xl border border-forest/12 bg-botanical/70 px-5 py-4 text-sm text-forest">
            <Sparkles className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <span>
              We focus on sustainable skin health, calm barrier support, and
              realistic progress rather than exaggerated promises of overnight
              or permanent removal.
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {cosmeticCarePageData.concerns.map((concern, idx) => (
              <Reveal
                key={concern.id}
                delay={idx * 0.06}
                className="flex flex-col overflow-hidden rounded-2xl border border-forest/12 bg-white shadow-sm"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-botanical">
                  <Image
                    src={concern.imageSrc}
                    alt={concern.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                      {concern.subtitle}
                    </span>
                    <h2 className="mt-1.5 font-serif text-3xl font-semibold text-forest">
                      {concern.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/85 sm:text-base">
                      {concern.description}
                    </p>

                    <p className="mt-4 rounded-xl bg-ivory px-4 py-2.5 text-xs font-semibold text-forest">
                      {concern.realisticGoal}
                    </p>

                    <ul className="mt-4 space-y-2 text-sm text-charcoal/80">
                      {concern.consultationFocus.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-forest/10 pt-5">
                    <Link
                      href={`/book-consultation?category=Cosmetic+Care&topic=${encodeURIComponent(
                        concern.title
                      )}`}
                      className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-forest-dark"
                    >
                      <CalendarCheck className="h-4 w-4 text-gold" aria-hidden="true" />
                      <span>Book Cosmetic Care Consultation</span>
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCta
        heading="Gentle, Realistic Cosmetic Skin Care"
        description="Speak with our team to understand which daily Ayurvedic skincare steps suit your complexion."
        whatsappMessage="Hello Amrutwell Ayurved, I would like to enquire about a Cosmetic Skin Care consultation."
      />
    </>
  );
}
