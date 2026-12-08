"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";
import type { FaqItem } from "@/data/home";
import { Reveal } from "@/components/motion/MotionPrimitives";

interface FaqAccordionProps {
  items: FaqItem[];
  heading?: string;
  eyebrow?: string;
  description?: string;
}

export function FaqAccordion({
  items,
  heading = "Frequently Asked Questions",
  eyebrow = "Clear Guidance",
  description = "Thoughtful answers to common questions about consultations, Panchakarma, skin and scalp care, and clinic appointments.",
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-t border-forest/10 bg-ivory py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            {eyebrow}
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl lg:text-[42px]">
            {heading}
          </h2>
          {description && (
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-charcoal/80">
              {description}
            </p>
          )}
        </Reveal>

        <div className="mt-10 space-y-3">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-forest/12 bg-white transition-colors"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-botanical/35"
                  >
                    <span className="font-serif text-xl font-semibold text-forest sm:text-[22px]">
                      {item.question}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-forest/20 bg-ivory text-forest">
                      {isOpen ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <motion.div
                        initial={{ y: -4 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="border-t border-forest/8 px-6 pb-6 pt-4 text-sm leading-relaxed text-charcoal/85 sm:text-base"
                      >
                        {item.answer}
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
