import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { clinicConfig } from "@/config/clinic";
import { footerNavigation } from "@/config/navigation";

export function Footer() {
  return (
    <footer className="border-t border-forest/15 bg-forest text-ivory pb-20 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-block rounded-2xl bg-ivory px-4 py-2.5 shadow-sm transition-transform duration-200 hover:scale-[1.01]"
            >
              <Image
                src="/images/brand/amrutwell-logo.webp"
                alt={`${clinicConfig.brandName} Panchakarma Centre`}
                width={1024}
                height={341}
                className="h-12 w-auto object-contain"
              />
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-ivory/85">
              {clinicConfig.primaryTagline} Authentic Panchakarma guidance,
              personalised Ayurvedic skin &amp; scalp care, cosmetic support,
              and botanical personal care products.
            </p>

            <p className="text-xs leading-relaxed text-ivory/70 max-w-sm">
              Information on this website is educational and does not replace an
              individual consultation with a qualified Ayurvedic physician or your
              treating medical doctor.
            </p>
          </div>

          {/* Practice Links */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-lg font-semibold text-white">
              Practice
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerNavigation.practice.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ivory/80 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments Links */}
          <div className="lg:col-span-3">
            <h2 className="font-serif text-lg font-semibold text-white">
              Specialisations
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerNavigation.treatments.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ivory/80 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mt-6 font-serif text-base font-semibold text-white">
              Legal &amp; Policies
            </h3>
            <ul className="mt-2.5 space-y-2 text-sm">
              {footerNavigation.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ivory/80 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinic Contact Column */}
          <div className="lg:col-span-3 space-y-3 text-sm">
            <h2 className="font-serif text-lg font-semibold text-white">
              Clinic Details
            </h2>
            <div className="flex items-start gap-2.5 text-ivory/85">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <div className="space-y-0.5">
                {clinicConfig.contact.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2.5 text-ivory/85">
              <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a
                href={clinicConfig.contact.phoneHref}
                className="transition-colors hover:text-gold"
              >
                {clinicConfig.contact.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-ivory/85">
              <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <a
                href={`mailto:${clinicConfig.contact.email}`}
                className="transition-colors hover:text-gold"
              >
                {clinicConfig.contact.email}
              </a>
            </div>
            <div className="flex items-start gap-2.5 text-ivory/85">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <div className="space-y-1 text-xs text-ivory/80">
                {clinicConfig.contact.workingHours.map((entry) => (
                  <p key={entry.days}>
                    <span className="font-semibold text-ivory">{entry.days}:</span>{" "}
                    {entry.hours}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Credit Row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-xs text-ivory/75 sm:flex-row sm:items-center">
          <p>
            © {clinicConfig.establishedYear}–2026 {clinicConfig.brandName}. All
            rights reserved.
          </p>
          <p className="font-medium text-gold/95">{clinicConfig.footerCredit}</p>
        </div>
      </div>
    </footer>
  );
}
