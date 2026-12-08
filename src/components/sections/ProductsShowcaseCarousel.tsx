"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { productCategoriesShowcase } from "@/data/products";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function ProductsShowcaseCarousel() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: "left" | "right") => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-ivory py-16 sm:py-20 lg:py-24 border-t border-forest/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Personal Care Range
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl lg:text-[42px]">
              Ayurvedic Products Showcase
            </h2>
            <p className="mt-3 text-base leading-relaxed text-charcoal/80">
              Explore our personal care categories crafted for gentle daily face
              and hair rituals. Product enquiries are handled directly with our
              clinic team.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-end">
            <button
              type="button"
              onClick={() => scrollByAmount("left")}
              aria-label="Scroll product categories left"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/20 bg-white text-forest transition-colors hover:bg-forest hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount("right")}
              aria-label="Scroll product categories right"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/20 bg-white text-forest transition-colors hover:bg-forest hover:text-white"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        <div
          ref={scrollContainerRef}
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 scroll-smooth"
        >
          {productCategoriesShowcase.map((cat) => (
            <Link
              key={cat.title}
              href={`/products?category=${encodeURIComponent(cat.filterGroup)}`}
              className="group relative flex w-[260px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-forest/12 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-forest/30 hover:shadow-md sm:w-[300px] lg:w-[320px]"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-botanical">
                <Image
                  src={cat.imageSrc}
                  alt={cat.imageAlt}
                  fill
                  sizes="310px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-ivory/90 px-3 py-1 text-[11px] font-medium text-forest backdrop-blur-sm">
                  Temporary Showcase Image
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                    {cat.filterGroup}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-forest">
                    {cat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                    {cat.tagline}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-forest group-hover:text-gold">
                  <span>View Category</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border border-forest/25 bg-white px-6 py-2.5 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-white"
          >
            <span>Browse All Products</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
