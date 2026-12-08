import { Check } from "lucide-react";
import { whyChoosePoints } from "@/data/home";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function WhyChooseSection() {
  return (
    <section className="border-t border-forest/10 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-4 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Our Commitment
            </span>
            <h2 className="font-serif text-3xl font-semibold text-forest sm:text-4xl lg:text-[42px] leading-tight">
              Why Choose Amrutwell Ayurved?
            </h2>
            <p className="text-base leading-relaxed text-charcoal/80">
              We combine time-honoured Ayurvedic discernment with honest,
              patient-first guidance—respecting your comfort, medical context,
              and individual pace of healing.
            </p>
          </Reveal>

          <div className="lg:col-span-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {whyChoosePoints.map((point, idx) => (
              <Reveal
                key={point.title}
                delay={idx * 0.05}
                className="flex items-start gap-4 rounded-2xl border border-forest/12 bg-ivory p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-forest/25 hover:bg-botanical/35 hover:shadow-sm"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest text-gold">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-forest">
                    {point.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-charcoal/80">
                    {point.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
