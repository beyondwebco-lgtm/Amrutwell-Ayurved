"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { specialisationsData } from "@/data/home";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function SpecialisationsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="border-t border-forest/10 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Core Clinical Focus
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl lg:text-[42px]">
              Our Specialisations
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-charcoal/75">
            Thoughtful, individualised Ayurvedic pathways rooted in classical
            principles and honest clinical guidance.
          </p>
        </Reveal>

        {/* Editorial Asymmetric Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {specialisationsData.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-forest/12 bg-ivory transition-all duration-300 hover:-translate-y-1 hover:border-forest/30 hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-botanical">
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-forest-dark/50 via-transparent to-transparent"
                />
                <span className="absolute left-5 top-5 inline-flex items-center rounded-full border border-white/30 bg-forest/85 px-3 py-1 text-xs font-semibold tracking-widest text-gold backdrop-blur-sm">
                  {item.number}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sage">
                    {item.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-semibold text-forest sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/80 sm:text-base">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-forest/10 pt-5">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-gold"
                  >
                    <span>Explore More</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
