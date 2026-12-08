import { Leaf, ShieldCheck, Sparkles, Droplets, Package } from "lucide-react";
import { trustHighlights } from "@/data/home";
import { Reveal } from "@/components/motion/MotionPrimitives";

const icons = [ShieldCheck, Leaf, Sparkles, Droplets, Package];

export function TrustBar() {
  return (
    <section
      aria-label="Practice Highlights"
      className="border-y border-forest/10 bg-botanical/70 py-7 sm:py-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {trustHighlights.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <li key={item}>
                <Reveal delay={idx * 0.05} yOffset={12} className="h-full">
                  <div className="flex h-full items-center gap-3 rounded-2xl border border-forest/10 bg-white/80 px-4 py-3.5 shadow-[0_2px_12px_rgba(35,78,63,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:border-forest/25 hover:bg-white hover:shadow-sm">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest text-gold">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold leading-snug text-forest">
                      {item}
                    </span>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
