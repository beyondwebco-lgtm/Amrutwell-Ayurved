import type { Metadata } from "next";
import { Info } from "lucide-react";
import { createPageMetadata } from "@/config/seo";
import { skinCarePageData } from "@/data/treatments";
import { PageBanner } from "@/components/layout/PageBanner";
import { SkinConcernsAccordion } from "@/components/sections/SkinConcernsAccordion";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = createPageMetadata({
  title: "Ayurvedic Skin Care",
  description:
    "Personalised Ayurvedic consultations for eczema, psoriasis, vitiligo, fungal infections, and urticaria with responsible supportive guidance.",
  path: "/treatments/skin-care",
  keywords: [
    "Ayurvedic skin care",
    "Ayurvedic consultation for psoriasis",
    "Ayurvedic eczema consultation",
    "Ayurvedic vitiligo supportive care",
  ],
});

export default function SkinCarePage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Treatments", href: "/treatments" },
          { label: "Skin Care" },
        ]}
        eyebrow={skinCarePageData.eyebrow}
        heading={skinCarePageData.heading}
        description={skinCarePageData.intro}
      />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-start gap-3 rounded-2xl border border-gold/45 bg-white p-4 text-sm leading-relaxed text-charcoal/85 sm:p-5">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
            <p>{skinCarePageData.disclaimerBanner}</p>
          </div>

          <SkinConcernsAccordion conditions={[...skinCarePageData.conditions]} />
        </div>
      </section>

      <FinalCta
        heading="Personalised Support for Sensitive Skin"
        description="Book a one-on-one consultation to discuss triggers, comfort routines, and supportive Ayurvedic skin care."
        whatsappMessage="Hello Amrutwell Ayurved, I would like to schedule an Ayurvedic Skin Care consultation."
      />
    </>
  );
}
