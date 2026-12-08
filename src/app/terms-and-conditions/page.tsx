import type { Metadata } from "next";
import { AlertCircle } from "lucide-react";
import { createPageMetadata } from "@/config/seo";
import { legalReviewNotice, termsSections } from "@/data/legal";
import { PageBanner } from "@/components/layout/PageBanner";

export const metadata: Metadata = createPageMetadata({
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing informational use, appointment requests, and product enquiries on Amrutwell Ayurved.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
        eyebrow="Legal & Compliance"
        heading="Terms & Conditions"
        description="Guidelines covering website use, provisional appointment enquiries, and informational product listings."
      />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-start gap-3 rounded-2xl border border-gold/45 bg-white p-4 text-xs leading-relaxed text-charcoal/85 sm:text-sm">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
            <p>{legalReviewNotice}</p>
          </div>

          <div className="space-y-6 rounded-3xl border border-forest/12 bg-white p-6 shadow-sm sm:p-10">
            {termsSections.map((section) => (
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
