import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/clinic";

interface WhatsAppButtonProps {
  message: string;
  label?: string;
  variant?: "primary" | "outline" | "subtle";
  className?: string;
}

export function WhatsAppButton({
  message,
  label = "Contact on WhatsApp",
  variant = "outline",
  className = "",
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(message);

  const variantClasses =
    variant === "primary"
      ? "bg-forest text-white hover:bg-forest-dark border border-forest shadow-sm"
      : variant === "subtle"
        ? "bg-botanical text-forest hover:bg-sage/25 border border-sage/40"
        : "border border-forest/30 bg-white text-forest hover:border-forest hover:bg-botanical/60";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 ${variantClasses} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
