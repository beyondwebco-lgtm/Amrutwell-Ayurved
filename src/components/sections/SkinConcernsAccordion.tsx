"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, CalendarCheck, AlertCircle } from "lucide-react";
import type { SkinConditionItem } from "@/data/treatments";

export function SkinConcernsAccordion({
  conditions,
}: {
  conditions: SkinConditionItem[];
}) {
  const [openId, setOpenId] = useState<string>(conditions[0]?.id ?? "");

  return (
    <div className="space-y-4">
      {conditions.map((condition) => {
        const isOpen = openId === condition.id;
        const panelId = `skin-panel-${condition.id}`;
        const buttonId = `skin-btn-${condition.id}`;

        return (
          <article
            key={condition.id}
            id={condition.id}
            className="overflow-hidden rounded-2xl border border-forest/15 bg-white shadow-sm"
          >
            <h2>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? "" : condition.id)}
                className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors hover:bg-ivory/80 sm:px-8 sm:py-5"
              >
                <div>
                  <span className="font-serif text-2xl font-semibold text-forest sm:text-3xl">
                    {condition.name}
                  </span>
                  <p className="mt-1 text-sm text-charcoal/75">
                    {condition.shortTagline}
                  </p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-forest/20 bg-ivory text-forest">
                  <ChevronDown
                    className={`h-5 w-5 transition-transform duration-250 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </button>
            </h2>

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
                  <div className="border-t border-forest/10 bg-ivory/45 px-6 py-6 sm:px-8 sm:py-8">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                      <div className="lg:col-span-4">
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-forest/10 bg-botanical">
                          <Image
                            src={condition.imageSrc}
                            alt={condition.imageAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 33vw"
                            className="object-cover"
                          />
                        </div>
                      </div>

                      <div className="lg:col-span-8 space-y-5">
                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                            Understanding the Concern
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-charcoal/85 sm:text-base">
                            {condition.educationalDescription}
                          </p>
                        </div>

                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                          <div>
                            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">
                              Common Concerns
                            </h3>
                            <ul className="mt-2 space-y-2 text-sm text-charcoal/80">
                              {condition.commonConcerns.map((concern) => (
                                <li key={concern} className="flex items-start gap-2">
                                  <span
                                    aria-hidden="true"
                                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                                  />
                                  <span>{concern}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">
                              Consultation Approach
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                              {condition.consultationApproach}
                            </p>
                          </div>
                        </div>

                        {condition.medicalReferralNote && (
                          <div className="flex items-start gap-2.5 rounded-xl border border-gold/40 bg-white p-3.5 text-xs leading-relaxed text-charcoal/85">
                            <AlertCircle
                              className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                              aria-hidden="true"
                            />
                            <span>{condition.medicalReferralNote}</span>
                          </div>
                        )}

                        <div className="pt-1">
                          <Link
                            href={`/book-consultation?category=Skin+Care&topic=${encodeURIComponent(
                              condition.name
                            )}`}
                            className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-forest-dark"
                          >
                            <CalendarCheck className="h-4 w-4 text-gold" aria-hidden="true" />
                            <span>Book Skin Care Consultation</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </article>
        );
      })}
    </div>
  );
}
