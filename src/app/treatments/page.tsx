import type { Metadata } from "next";
import { createPageMetadata } from "@/config/seo";
import { PageBanner } from "@/components/layout/PageBanner";
import { TreatmentCards } from "@/components/sections/TreatmentCards";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = createPageMetadata({
  title: "Treatments & Specialisations",
  description:
    "Explore Amrutwell Ayurved’s specialised care across Authentic Panchakarma, Ayurvedic Skin Care, Cosmetic Skin Care, and Hair & Scalp Care.",
  path: "/treatments",
});

export default function TreatmentsPage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Treatments" }]}
        eyebrow="Holistic Healthcare"
        heading="Our Ayurvedic Treatments & Specialisations"
        description="Every area of care at Amrutwell Ayurved starts with individual evaluation, honest communication, and personalised guidance."
      />

      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <TreatmentCards />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
