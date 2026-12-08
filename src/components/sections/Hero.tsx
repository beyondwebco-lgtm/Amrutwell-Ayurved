"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, CalendarCheck, Sparkles } from "lucide-react";
import { heroData } from "@/data/home";
import { BotanicalFloat } from "@/components/motion/MotionPrimitives";
import { GsapHeroParallax } from "@/components/motion/GsapHeroParallax";

export function Hero() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-label="Hero"
      className="relative isolate overflow-hidden bg-forest text-ivory"
    >
      {/* Background Photography with Subtle GSAP Parallax + Gentle Ambient Scale */}
      <GsapHeroParallax className="absolute inset-0 -z-20 scale-105">
        <motion.div
          initial={prefersReduced ? false : { scale: 1.06, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-full w-full"
        >
          <Image
            src={heroData.image.src}
            alt={heroData.image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
        </motion.div>
      </GsapHeroParallax>

      {/* Atmospheric Muted Forest Vignette for High WCAG Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#193A2E]/95 via-[#234E3F]/82 to-[#234E3F]/55"
      />

      {/* Subtle Floating Botanical Accents */}
      <BotanicalFloat
        duration={10}
        className="pointer-events-none absolute right-10 top-12 -z-10 hidden h-40 w-40 text-gold/30 lg:block"
      />
      <BotanicalFloat
        duration={13}
        className="pointer-events-none absolute bottom-10 right-1/3 -z-10 hidden h-28 w-28 text-sage/25 md:block"
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-22 lg:px-8 lg:py-28 2xl:py-36">
        <div className="max-w-2xl">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-forest-dark/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold backdrop-blur-sm"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{heroData.eyebrow}</span>
          </motion.div>

          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-serif text-[clamp(2.15rem,5vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-white"
          >
            {heroData.heading}
          </motion.h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-ivory/90 sm:text-lg"
          >
            {heroData.description}
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <Link
              href={heroData.primaryCta.href}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-charcoal shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d1b27b] hover:shadow-md active:translate-y-0"
            >
              <CalendarCheck className="h-4 w-4 text-forest-dark" aria-hidden="true" />
              <span>{heroData.primaryCta.label}</span>
            </Link>

            <Link
              href={heroData.secondaryCta.href}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ivory/40 bg-white/10 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-ivory hover:bg-white/20 active:translate-y-0"
            >
              <span>{heroData.secondaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
