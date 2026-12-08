"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { clinicConfig } from "@/config/clinic";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function TestimonialsSection() {
  const verifiedTestimonials = clinicConfig.testimonials.filter(
    (item) => item.consented
  );
  const [activeIndex, setActiveIndex] = useState(0);

  // Remain completely hidden until genuine consented patient testimonials are supplied.
  if (verifiedTestimonials.length === 0) {
    return null;
  }

  const current = verifiedTestimonials[activeIndex];
  const goPrev = () =>
    setActiveIndex((prev) =>
      prev === 0 ? verifiedTestimonials.length - 1 : prev - 1
    );
  const goNext = () =>
    setActiveIndex((prev) =>
      prev === verifiedTestimonials.length - 1 ? 0 : prev + 1
    );

  return (
    <section className="border-t border-forest/10 bg-botanical/60 py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Patient Voices
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl">
            Reflections on Personalised Care
          </h2>

          <div className="mt-10 rounded-3xl border border-forest/12 bg-white p-8 shadow-sm sm:p-10">
            <Quote
              className="mx-auto h-8 w-8 text-gold/75"
              aria-hidden="true"
            />
            <blockquote className="mt-5 font-serif text-xl italic leading-relaxed text-forest sm:text-2xl">
              &ldquo;{current.quote}&rdquo;
            </blockquote>
            <p className="mt-5 text-sm font-semibold text-charcoal">
              {current.patientInitialsOrName}
            </p>
            <p className="text-xs uppercase tracking-widest text-charcoal/65">
              {current.careCategory}
            </p>

            {verifiedTestimonials.length > 1 && (
              <div className="mt-7 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous testimonial"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest/20 text-forest hover:bg-botanical"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="text-xs font-medium text-charcoal/70">
                  {activeIndex + 1} / {verifiedTestimonials.length}
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next testimonial"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest/20 text-forest hover:bg-botanical"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
