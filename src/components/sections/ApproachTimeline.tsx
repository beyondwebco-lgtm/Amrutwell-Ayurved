"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { approachSteps } from "@/data/home";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function ApproachTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"],
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      ref={containerRef}
      className="bg-botanical/55 py-16 sm:py-20 lg:py-24 border-t border-forest/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            How Care Unfolds
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl lg:text-[42px]">
            Our Approach
          </h2>
          <p className="mt-3 text-base leading-relaxed text-charcoal/80">
            A calm, structured consultation journey designed around clarity,
            individual comfort, and consistent follow-up.
          </p>
        </Reveal>

        {/* Scroll-driven horizontal progress indicator on desktop */}
        <div className="mt-10 hidden lg:block">
          <div className="relative h-1 w-full overflow-hidden rounded-full bg-forest/15">
            {prefersReduced ? (
              <div className="h-full w-full bg-forest" />
            ) : (
              <motion.div
                style={{ scaleX, transformOrigin: "left" }}
                className="h-full w-full bg-gradient-to-r from-forest via-gold to-forest"
              />
            )}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {approachSteps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex flex-col rounded-2xl border border-forest/12 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-forest/25 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-3xl font-semibold text-gold">
                  {item.step}
                </span>
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full bg-forest/30 ring-4 ring-botanical"
                />
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-forest">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-charcoal/80">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
