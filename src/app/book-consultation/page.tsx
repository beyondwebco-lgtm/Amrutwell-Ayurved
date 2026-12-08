import type { Metadata } from "next";
import { Phone, Clock, ShieldCheck } from "lucide-react";
import { createPageMetadata } from "@/config/seo";
import { clinicConfig } from "@/config/clinic";
import { PageBanner } from "@/components/layout/PageBanner";
import { ConsultationForm } from "@/components/sections/ConsultationForm";

export const metadata: Metadata = createPageMetadata({
  title: "Book Consultation",
  description:
    "Request a personalised Ayurvedic consultation at Amrutwell Ayurved for Panchakarma, Skin Care, Cosmetic Care, Hair & Scalp Care, or Product Enquiries.",
  path: "/book-consultation",
});

export default function BookConsultationPage() {
  return (
    <>
      <PageBanner
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Book Consultation" },
        ]}
        eyebrow="Personalised Care"
        heading="Book Your Ayurvedic Consultation"
        description="Share your preferred consultation category and timing below. Your enquiry is sent directly to our clinic on WhatsApp, and appointments are confirmed once our team replies."
      />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ConsultationForm />
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl border border-forest/15 bg-white p-6 shadow-sm sm:p-8 space-y-5">
                <h2 className="font-serif text-2xl font-semibold text-forest">
                  Before Your Appointment
                </h2>
                <ul className="space-y-3 text-sm leading-relaxed text-charcoal/80">
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                      aria-hidden="true"
                    />
                    <span>
                      Do not share medical files or photos through the web form;
                      you may discuss your history privately during your
                      consultation.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                      aria-hidden="true"
                    />
                    <span>
                      Requested time slots are provisional until confirmed by
                      Amrutwell Ayurved via WhatsApp or phone call.
                    </span>
                  </li>
                </ul>

                <div className="border-t border-forest/10 pt-5 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                    Prefer Calling Directly?
                  </p>
                  <a
                    href={clinicConfig.contact.phoneHref}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-forest/25 bg-ivory px-5 py-3 text-sm font-semibold text-forest transition-colors hover:bg-botanical"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{clinicConfig.contact.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
