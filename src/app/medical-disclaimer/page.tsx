import type { Metadata } from "next";
import { AlertCircle } from "lucide-react";
import { createPageMetadata } from "@/config/seo";
import { legalReviewNotice, medicalDisclaimerSections } from "@/data/legal";
import { PageBanner } from "@/components/layout/PageBanner";

export const metadata: Metadata = createPageMetadata({
  title: "Medical Disclaimer",
  description:
    "Educational medical disclaimer for Amrutwell Ayurved regarding individual clinical assessment, outcomes, and ongoing medical care.",
  path: "/medical-disclaimer",
});

export default function MedicalDisclaimerPage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Medical Disclaimer" },
        ]}
        eyebrow="Responsible Healthcare"
        heading="Medical Disclaimer"
        description="Important educational notice regarding individual clinical assessment, expected outcomes, and ongoing prescribed medical treatment."
      />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-start gap-3 rounded-2xl border border-gold/45 bg-white p-4 text-xs leading-relaxed text-charcoal/85 sm:text-sm">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
            <p>{legalReviewNotice}</p>
          </div>

          <div className="space-y-6 rounded-3xl border border-forest/12 bg-white p-6 shadow-sm sm:p-10">
            {medicalDisclaimerSections.map((section) => (
              <div key={section.title} className="space-y-2.5">
                <h2 className="font-serif text-2xl font-semibold text-forest">
                  {section.title}
                </h2>
                {section.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-sm leading-relaxed text-charcoal/85 sm:text-base"
                  >
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
