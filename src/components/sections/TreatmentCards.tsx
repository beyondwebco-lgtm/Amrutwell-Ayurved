import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { specialisationsData } from "@/data/home";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function TreatmentCards() {
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      {specialisationsData.map((item, idx) => (
        <Reveal
          key={item.id}
          delay={idx * 0.06}
          className="group flex flex-col overflow-hidden rounded-2xl border border-forest/12 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-forest/30 hover:shadow-md"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-botanical">
            <Image
              src={item.imageSrc}
              alt={item.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>

          <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                {item.number} · {item.subtitle}
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-forest">
                {item.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/80 sm:text-base">
                {item.description}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-forest/10 flex flex-wrap items-center justify-between gap-3">
              <Link
                href={item.href}
                className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-gold"
              >
                <span>View Details</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={`/book-consultation?category=${encodeURIComponent(
                  item.id === "panchakarma"
                    ? "Panchakarma"
                    : item.id === "skin-care"
                      ? "Skin Care"
                      : item.id === "cosmetic-care"
                        ? "Cosmetic Care"
                        : "Hair & Scalp Care"
                )}`}
                className="rounded-full bg-botanical px-4 py-2 text-xs font-semibold text-forest transition-colors hover:bg-forest hover:text-white"
              >
                Book Consultation
              </Link>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
