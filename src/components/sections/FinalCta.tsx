import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { finalCtaData } from "@/data/home";
import { WhatsAppButton } from "./WhatsAppButton";
import { Reveal, BotanicalFloat } from "@/components/motion/MotionPrimitives";

interface FinalCtaProps {
  heading?: string;
  description?: string;
  whatsappMessage?: string;
}

export function FinalCta({
  heading = finalCtaData.heading,
  description = finalCtaData.description,
  whatsappMessage = "Hello Amrutwell Ayurved, I would like to book an Ayurvedic consultation.",
}: FinalCtaProps) {
  return (
    <section className="relative overflow-hidden bg-forest py-16 text-ivory sm:py-20 lg:py-24">
      <BotanicalFloat
        duration={11}
        className="pointer-events-none absolute -left-8 bottom-4 h-36 w-36 text-gold/25"
      />
      <BotanicalFloat
        duration={14}
        className="pointer-events-none absolute right-6 top-6 h-32 w-32 text-sage/25"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Personalised Care Since 2010
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-white sm:text-4xl lg:text-5xl leading-tight">
            {heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ivory/85 sm:text-lg">
            {description}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href={finalCtaData.primaryHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-charcoal shadow-sm transition-all duration-200 hover:bg-[#d1b27b] sm:w-auto"
            >
              <CalendarCheck className="h-4 w-4 text-forest-dark" aria-hidden="true" />
              <span>{finalCtaData.primaryLabel}</span>
            </Link>

            <WhatsAppButton
              message={whatsappMessage}
              label={finalCtaData.secondaryLabel}
              variant="outline"
              className="w-full border-ivory/40 bg-white/10 text-white hover:border-white hover:bg-white/20 sm:w-auto"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
