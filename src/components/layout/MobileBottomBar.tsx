import Link from "next/link";
import { Phone, MessageCircle, CalendarCheck } from "lucide-react";
import { buildWhatsAppUrl, clinicConfig } from "@/config/clinic";

export function MobileBottomBar() {
  const whatsappHref = buildWhatsAppUrl(
    "Hello Amrutwell Ayurved, I would like to enquire about an Ayurvedic consultation."
  );

  return (
    <div
      role="region"
      aria-label="Quick clinic actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-forest/15 bg-ivory/95 px-2.5 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(35,78,63,0.08)] backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-3 gap-1.5 sm:gap-2">
        <a
          href={clinicConfig.contact.phoneHref}
          className="flex min-h-11 items-center justify-center gap-1 rounded-full border border-forest/20 bg-white px-2 text-[11px] font-semibold text-forest transition-colors hover:bg-botanical sm:gap-1.5 sm:px-3 sm:text-xs"
        >
          <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center justify-center gap-1 rounded-full border border-forest/20 bg-botanical px-2 text-[11px] font-semibold text-forest transition-colors hover:bg-sage/25 sm:gap-1.5 sm:px-3 sm:text-xs"
        >
          <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <Link
          href="/book-consultation"
          className="flex min-h-11 items-center justify-center gap-1 rounded-full bg-forest px-2 text-[11px] font-semibold text-white shadow-sm transition-colors hover:bg-forest-dark sm:gap-1.5 sm:px-3 sm:text-xs"
        >
          <CalendarCheck className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
          <span>Book</span>
        </Link>
      </div>
    </div>
  );
}
