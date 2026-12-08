"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Expand, X, ChevronLeft, ChevronRight } from "lucide-react";
import { clinicGalleryData, type ClinicGalleryItem } from "@/data/gallery";
import { Reveal } from "@/components/motion/MotionPrimitives";

interface ClinicGallerySectionProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  id?: string;
}

export function ClinicGallerySection({
  eyebrow = "Inside Our Practice",
  heading = "Clinic & Panchakarma Gallery",
  description = "A look inside Amrutwell Ayurved’s therapy rooms, traditional Panchakarma equipment, and serene treatment spaces.",
  id = "clinic-gallery",
}: ClinicGallerySectionProps) {
  const prefersReduced = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const activeItem: ClinicGalleryItem | null =
    selectedIndex !== null ? clinicGalleryData[selectedIndex] ?? null : null;

  const closeModal = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : prev === 0
          ? clinicGalleryData.length - 1
          : prev - 1
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : prev === clinicGalleryData.length - 1
          ? 0
          : prev + 1
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedIndex, closeModal, showPrev, showNext]);

  return (
    <section
      id={id}
      className="border-t border-forest/10 bg-botanical/45 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              {eyebrow}
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl lg:text-[42px]">
              {heading}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-charcoal/80">
            {description}
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
          {clinicGalleryData.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`${item.spanClass} group flex flex-col overflow-hidden rounded-2xl border border-forest/12 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-forest/25 hover:shadow-lg`}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Open full view of ${item.title}`}
                className="relative w-full overflow-hidden bg-botanical text-left aspect-[16/10] md:aspect-auto md:h-64 lg:h-72 xl:h-80"
              >
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-forest-dark/45 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80"
                />
                <span className="absolute left-4 top-4 rounded-full bg-ivory/92 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-forest backdrop-blur-sm">
                  {item.category}
                </span>
                <span className="absolute bottom-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-forest/85 text-gold opacity-90 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <figcaption className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <h3 className="font-serif text-2xl font-semibold text-forest">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-charcoal/80">
                  {item.caption}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Smooth Animated Lightbox */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-lightbox-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/85 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/15 bg-ivory shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-forest/10 px-5 py-3.5 sm:px-6">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                    {activeItem.category} · {selectedIndex + 1} /{" "}
                    {clinicGalleryData.length}
                  </span>
                  <h3
                    id="gallery-lightbox-title"
                    className="font-serif text-xl font-semibold text-forest sm:text-2xl"
                  >
                    {activeItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close gallery preview"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest/20 bg-white text-forest transition-colors hover:bg-botanical"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative h-[46dvh] w-full bg-charcoal/95 sm:h-[58dvh]">
                <Image
                  src={activeItem.imageSrc}
                  alt={activeItem.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-contain"
                />

                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous gallery photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-ivory/90 text-forest shadow-md transition-transform hover:scale-105"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next gallery photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-ivory/90 text-forest shadow-md transition-transform hover:scale-105"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="px-5 py-4 text-sm leading-relaxed text-charcoal/85 sm:px-6">
                {activeItem.caption}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
