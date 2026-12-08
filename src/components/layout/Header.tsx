"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Menu, X, CalendarCheck } from "lucide-react";
import { mainNavigation } from "@/config/navigation";
import { clinicConfig } from "@/config/clinic";
import { ScrollProgressBar } from "@/components/motion/MotionPrimitives";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpenForPath, setDropdownOpenForPath] = useState<string | null>(null);
  const [mobileMenuOpenForPath, setMobileMenuOpenForPath] = useState<string | null>(null);
  const [mobileTreatmentsOpen, setMobileTreatmentsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const dropdownOpen = dropdownOpenForPath === pathname;
  const mobileMenuOpen = mobileMenuOpenForPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpenForPath(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpenForPath(null);
        setMobileMenuOpenForPath(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-forest/10 bg-ivory/95 shadow-sm backdrop-blur-md"
          : "border-b border-forest/8 bg-ivory/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-[72px] sm:h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <Link
          href="/"
          className="group flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
        >
          <Image
            src="/images/brand/amrutwell-logo.webp"
            alt={`${clinicConfig.brandName} Panchakarma Centre`}
            width={1024}
            height={341}
            priority
            className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02] sm:h-12 xl:h-14"
          />
        </Link>

        {/* Single-line Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex lg:items-center lg:gap-4 xl:gap-7">
          {mainNavigation.map((item) => {
            const active = isRouteActive(item.href);

            if (item.children) {
              return (
                <div
                  key={item.href}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDropdownOpenForPath(pathname)}
                  onMouseLeave={() => setDropdownOpenForPath(null)}
                >
                  <div className="flex items-center gap-1">
                    <Link
                      href={item.href}
                      data-active={active}
                      className={`nav-link-underline whitespace-nowrap text-[13px] xl:text-sm font-medium transition-colors ${
                        active
                          ? "text-forest font-semibold"
                          : "text-charcoal hover:text-forest"
                      }`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-label="Toggle Treatments Menu"
                      aria-expanded={dropdownOpen}
                      aria-haspopup="menu"
                      onClick={() =>
                        setDropdownOpenForPath((prev) =>
                          prev === pathname ? null : pathname
                        )
                      }
                      className="rounded p-0.5 text-charcoal/75 transition-colors hover:text-forest"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          dropdownOpen ? "rotate-180 text-forest" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        role="menu"
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-0 top-full pt-3 w-80"
                      >
                        <div className="rounded-2xl border border-forest/12 bg-white p-2.5 shadow-xl">
                          {item.children.map((child) => {
                            const childActive = pathname === child.href;
                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                role="menuitem"
                                className={`block rounded-xl px-4 py-3 transition-colors ${
                                  childActive
                                    ? "bg-botanical text-forest"
                                    : "hover:bg-ivory text-charcoal"
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <span className="text-sm font-semibold text-forest">
                                    {child.label}
                                  </span>
                                  <span className="text-xs text-gold">→</span>
                                </div>
                                <p className="mt-1 text-xs leading-relaxed text-charcoal/75">
                                  {child.description}
                                </p>
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                data-active={active}
                className={`nav-link-underline whitespace-nowrap text-[13px] xl:text-sm font-medium transition-colors ${
                  active
                    ? "text-forest font-semibold"
                    : "text-charcoal hover:text-forest"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <Link
            href="/book-consultation"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-forest px-4 py-2.5 xl:px-5 text-[13px] xl:text-sm font-medium text-white shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-forest-dark hover:shadow-md active:translate-y-0"
          >
            <CalendarCheck className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>Book Consultation</span>
          </Link>
        </nav>

        {/* Mobile Drawer Trigger */}
        <button
          type="button"
          onClick={() =>
            setMobileMenuOpenForPath((prev) =>
              prev === pathname ? null : pathname
            )
          }
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/20 bg-white text-forest transition-colors hover:bg-botanical lg:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-forest/10 bg-ivory lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="mx-auto max-w-7xl space-y-1 px-4 py-5 sm:px-6">
              {mainNavigation.map((item) => {
                const active = isRouteActive(item.href);

                if (item.children) {
                  return (
                    <div key={item.href} className="rounded-xl border border-forest/10 bg-white/70">
                      <div className="flex items-center justify-between px-4 py-3">
                        <Link
                          href={item.href}
                          className={`text-base font-medium ${
                            active ? "text-forest font-semibold" : "text-charcoal"
                          }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileTreatmentsOpen((prev) => !prev)}
                          aria-expanded={mobileTreatmentsOpen}
                          aria-label="Expand treatments submenu"
                          className="rounded-lg p-1.5 text-forest hover:bg-botanical"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              mobileTreatmentsOpen ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      <AnimatePresence initial={false}>
                        {mobileTreatmentsOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden border-t border-forest/10 bg-botanical/40 px-4 py-2"
                          >
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
                                  pathname === child.href
                                    ? "bg-white text-forest font-semibold"
                                    : "text-charcoal/90 hover:text-forest"
                                }`}
                              >
                                {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      active
                        ? "bg-botanical text-forest font-semibold"
                        : "text-charcoal hover:bg-white/70"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="pt-3">
                <Link
                  href="/book-consultation"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3.5 text-sm font-semibold text-white shadow-sm"
                >
                  <CalendarCheck className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>Book Consultation</span>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
      <ScrollProgressBar />
    </header>
  );
}
