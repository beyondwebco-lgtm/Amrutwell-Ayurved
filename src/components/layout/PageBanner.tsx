import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";
import { BotanicalFloat, Reveal } from "@/components/motion/MotionPrimitives";

interface PageBannerProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  heading: string;
  description: string;
}

export function PageBanner({
  breadcrumbs,
  eyebrow,
  heading,
  description,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-forest py-14 text-ivory sm:py-16 lg:py-20">
      <BotanicalFloat
        duration={12}
        className="pointer-events-none absolute right-8 top-4 h-36 w-36 text-gold/25"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} light />
        <div className="max-w-3xl">
          <Reveal immediate yOffset={10} delay={0.02}>
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              {eyebrow}
            </span>
          </Reveal>
          <Reveal immediate yOffset={14} delay={0.08}>
            <h1 className="mt-2 font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl">
              {heading}
            </h1>
          </Reveal>
          <Reveal immediate yOffset={14} delay={0.14}>
            <p className="mt-4 text-base leading-relaxed text-ivory/85 sm:text-lg">
              {description}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
