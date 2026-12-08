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
      className="fixed inset-x-0 bottom-0 z-40 border-t border-forest/15 bg-ivory/95 px-3 py-2 shadow-[0_-4px_20px_rgba(35,78,63,0.08)] backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-3 gap-2">
        <a
          href={clinicConfig.contact.phoneHref}
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-forest/20 bg-white px-3 text-xs font-semibold text-forest transition-colors hover:bg-botanical"
        >
          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-forest/20 bg-botanical px-3 text-xs font-semibold text-forest transition-colors hover:bg-sage/25"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <Link
          href="/book-consultation"
          className="flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-forest px-3 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-forest-dark"
        >
          <CalendarCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
          <span>Book</span>
        </Link>
      </div>
    </div>
  );
}
