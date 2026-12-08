import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, Navigation, MessageCircle } from "lucide-react";
import { createPageMetadata } from "@/config/seo";
import { clinicConfig, buildWhatsAppUrl } from "@/config/clinic";
import { PageBanner } from "@/components/layout/PageBanner";
import { ConsultationForm } from "@/components/sections/ConsultationForm";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Contact Amrutwell Ayurved to request an appointment, check clinic hours, get directions, or connect via phone and WhatsApp.",
  path: "/contact",
});

export default function ContactPage() {
  const directWhatsappUrl = buildWhatsAppUrl(
    "Hello Amrutwell Ayurved, I would like to enquire about clinic timings and consultations."
  );

  return (
    <>
      <PageBanner
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        eyebrow="Visit or Reach Out"
        heading="Contact Amrutwell Ayurved"
        description="Connect with our clinic for consultation enquiries, clinic timings, directions, or personal care product questions."
      />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Clinic Details & Map Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl border border-forest/15 bg-white p-6 shadow-sm sm:p-8 space-y-6">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                    Clinic Information
                  </span>
                  <h2 className="mt-1.5 font-serif text-3xl font-semibold text-forest">
                    {clinicConfig.brandName}
                  </h2>
                </div>

                <div className="space-y-4 text-sm text-charcoal/85">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
                    <div className="space-y-0.5">
                      <p className="font-semibold text-forest">Clinic Address</p>
                      {clinicConfig.contact.addressLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-forest">Phone &amp; WhatsApp</p>
                      <a
                        href={clinicConfig.contact.phoneHref}
                        className="hover:text-forest underline underline-offset-2"
                      >
                        {clinicConfig.contact.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-forest">Email</p>
                      <a
                        href={`mailto:${clinicConfig.contact.email}`}
                        className="hover:text-forest underline underline-offset-2"
                      >
                        {clinicConfig.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-forest">Working Hours</p>
                      <div className="mt-1 space-y-1">
                        {clinicConfig.contact.workingHours.map((entry) => (
                          <p key={entry.days}>
                            <span className="font-medium">{entry.days}:</span>{" "}
                            {entry.hours}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 border-t border-forest/10 pt-5 sm:flex-row">
                  <a
                    href={clinicConfig.contact.phoneHref}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-forest-dark"
                  >
                    <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                    <span>Call Clinic</span>
                  </a>
                  <a
                    href={directWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-forest/25 bg-ivory px-5 py-3 text-sm font-medium text-forest transition-colors hover:bg-botanical"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Google Maps Integration */}
              <div className="overflow-hidden rounded-3xl border border-forest/15 bg-white shadow-sm">
                {clinicConfig.contact.googleMapsEmbedUrl ? (
                  <iframe
                    title="Amrutwell Ayurved Clinic Location Map"
                    src={clinicConfig.contact.googleMapsEmbedUrl}
                    className="h-64 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="flex h-56 flex-col items-center justify-center bg-botanical/60 p-6 text-center">
                    <MapPin className="h-8 w-8 text-forest" aria-hidden="true" />
                    <p className="mt-3 font-serif text-xl font-semibold text-forest">
                      Clinic Map Pin
                    </p>
                    <p className="mt-1 max-w-xs text-xs leading-relaxed text-charcoal/75">
                      Add the verified Google Maps embed URL in{" "}
                      <code>src/config/clinic.ts</code> once the clinic location
                      is confirmed.
                    </p>
                  </div>
                )}

                <div className="flex items-center justify-between border-t border-forest/10 p-4">
                  <span className="text-xs font-medium text-charcoal/75">
                    Need help finding the clinic?
                  </span>
                  <a
                    href={clinicConfig.contact.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-botanical px-4 py-2 text-xs font-semibold text-forest transition-colors hover:bg-forest hover:text-white"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Appointment Enquiry Form Column */}
            <div className="lg:col-span-7">
              <ConsultationForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
