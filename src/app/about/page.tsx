import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, CheckCircle2, Info, ShieldCheck } from "lucide-react";
import { createPageMetadata } from "@/config/seo";
import { clinicConfig } from "@/config/clinic";
import { aboutPageData } from "@/data/about";
import { PageBanner } from "@/components/layout/PageBanner";
import { Reveal, ImageMaskReveal } from "@/components/motion/MotionPrimitives";
import { ClinicGallerySection } from "@/components/sections/ClinicGallerySection";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = createPageMetadata({
  title: "About Us",
  description:
    "Learn about Amrutwell Ayurved, serving patients since 2010 with classical Ayurvedic consultations, authentic Panchakarma guidance, and specialised skin and scalp care.",
  path: "/about",
  keywords: ["Amrutwell Ayurved", "Ayurvedic clinic since 2010"],
});

export default function AboutPage() {
  const { practitioner } = clinicConfig;

  return (
    <>
      <PageBanner
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        eyebrow={aboutPageData.eyebrow}
        heading={aboutPageData.heading}
        description={clinicConfig.alternativeTagline}
      />

      {/* Practice Story & Botanical Showcase */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <Reveal>
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                  Our History · Est. {clinicConfig.establishedYear}
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
                  A Tradition of Thoughtful Ayurvedic Care
                </h2>
              </Reveal>

              <Reveal delay={0.08} className="space-y-4">
                {aboutPageData.storyParagraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-relaxed text-charcoal/85"
                  >
                    {paragraph}
                  </p>
                ))}
              </Reveal>
            </div>

            <div className="lg:col-span-6 space-y-3">
              <ImageMaskReveal className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-forest/12 bg-botanical shadow-md">
                <Image
                  src="/images/about/tradition-care.webp"
                  alt="Traditional Ayurvedic botanicals and natural preparation tools"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </ImageMaskReveal>
              <p className="text-xs leading-relaxed text-charcoal/70">
                {aboutPageData.environmentNotice}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy & Authentic Practices */}
      <section className="border-t border-forest/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Philosophy &amp; Approach
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
              Grounded in Authentic Ayurvedic Principles
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {aboutPageData.philosophyPillars.map((pillar, idx) => (
              <Reveal
                key={pillar.title}
                delay={idx * 0.08}
                className="rounded-2xl border border-forest/12 bg-ivory p-6 sm:p-7"
              >
                <CheckCircle2 className="h-6 w-6 text-gold" aria-hidden="true" />
                <h3 className="mt-4 font-serif text-2xl font-semibold text-forest">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal/80">
                  {pillar.description}
                </p>
              </Reveal>
            ))}
          </div>

          {/* Mission & Vision */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <Reveal className="rounded-2xl border border-forest/15 bg-botanical/60 p-7 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Our Mission
              </span>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-forest">
                Personalised, Responsible Care
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/85 sm:text-base">
                {aboutPageData.mission}
              </p>
            </Reveal>

            <Reveal
              delay={0.08}
              className="rounded-2xl border border-forest/15 bg-forest p-7 text-ivory sm:p-8"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Our Vision
              </span>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-white">
                Enduring Holistic Well-being
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory/85 sm:text-base">
                {aboutPageData.vision}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Configurable Practitioner Profile & Clinic Ambience */}
      <section className="border-t border-forest/10 bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <Reveal className="rounded-3xl border border-forest/15 bg-white p-7 shadow-sm sm:p-9">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Practitioner Profile</span>
                </div>

                <h2 className="mt-3 font-serif text-3xl font-semibold text-forest">
                  {practitioner.name}
                </h2>
                <p className="mt-1 text-sm font-medium text-sage">
                  {practitioner.role}
                </p>

                <dl className="mt-6 space-y-3 border-t border-forest/10 pt-5 text-sm">
                  <div>
                    <dt className="font-semibold text-forest">Qualifications</dt>
                    <dd className="text-charcoal/80">
                      {practitioner.qualifications}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-forest">
                      Registration Details
                    </dt>
                    <dd className="text-charcoal/80">
                      {practitioner.registrationDetails}
                    </dd>
                  </div>
                </dl>

                <p className="mt-5 text-sm leading-relaxed text-charcoal/80">
                  {practitioner.bio}
                </p>

                {!practitioner.isPublished && (
                  <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-gold/35 bg-ivory p-3.5 text-xs leading-relaxed text-charcoal/80">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                    <span>
                      Practitioner details, verified council registration, and a
                      professional clinic portrait are configured in{" "}
                      <code>src/config/clinic.ts</code> and will be updated once
                      supplied by the clinic.
                    </span>
                  </div>
                )}

                <div className="mt-6">
                  <Link
                    href="/book-consultation"
                    className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-forest-dark"
                  >
                    <CalendarCheck className="h-4 w-4 text-gold" aria-hidden="true" />
                    <span>Schedule a Consultation</span>
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-forest/12 bg-botanical">
                <Image
                  src="/images/gallery/shirodhara-swedana-suite.webp"
                  alt="Amrutwell Ayurved Panchakarma suite with Shirodhara and Swedana chamber"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-forest/12 bg-botanical">
                <Image
                  src="/images/gallery/clinic-therapy-room.webp"
                  alt="Amrutwell Ayurved private Ayurvedic therapy room"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ClinicGallerySection />

      <FinalCta />
    </>
  );
}
