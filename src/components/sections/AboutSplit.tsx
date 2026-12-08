import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { aboutHomeData } from "@/data/home";
import {
  Reveal,
  ImageMaskReveal,
  ParallaxFrame,
} from "@/components/motion/MotionPrimitives";

export function AboutSplit() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-ivory">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <ImageMaskReveal className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-forest/10 bg-botanical shadow-md">
              <ParallaxFrame className="h-full w-full" range={14}>
                <Image
                  src={aboutHomeData.image.src}
                  alt={aboutHomeData.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </ParallaxFrame>
            </ImageMaskReveal>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <Reveal>
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                {aboutHomeData.eyebrow}
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-forest sm:text-4xl lg:text-[42px] leading-tight">
                {aboutHomeData.heading}
              </h2>
            </Reveal>

            <Reveal delay={0.08} className="space-y-4">
              {aboutHomeData.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-charcoal/85"
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.14}>
              <div className="pt-2">
                <Link
                  href={aboutHomeData.ctaHref}
                  className="inline-flex items-center gap-2 rounded-full border border-forest bg-forest px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:bg-forest-dark hover:gap-3"
                >
                  <span>{aboutHomeData.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
