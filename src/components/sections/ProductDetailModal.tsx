"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { X, MessageCircle, ClipboardList, Info } from "lucide-react";
import type { ProductItem } from "@/data/products";
import { buildWhatsAppUrl } from "@/config/clinic";

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/60 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-forest/15 bg-ivory shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest/15 bg-white text-forest shadow-sm transition-colors hover:bg-botanical"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative aspect-[4/3] w-full bg-botanical md:aspect-auto md:min-h-[360px]">
                <Image
                  src={product.imageSrc}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 340px"
                  className="object-cover"
                />
                {product.isTemporaryImage && (
                  <span className="absolute bottom-3 left-3 rounded-full bg-ivory/95 px-3 py-1 text-[11px] font-medium text-forest">
                    Temporary Showcase Image
                  </span>
                )}
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div className="space-y-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                      {product.category}
                    </span>
                    <h2
                      id="product-modal-title"
                      className="mt-1 font-serif text-3xl font-semibold text-forest"
                    >
                      {product.name}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-charcoal/85">
                    {product.shortDescription}
                  </p>

                  <div className="space-y-2.5 rounded-2xl border border-forest/10 bg-white p-4 text-xs leading-relaxed text-charcoal/80">
                    <div>
                      <span className="font-semibold text-forest">Ingredients: </span>
                      {product.ingredients && product.ingredients.length > 0
                        ? product.ingredients.join(", ")
                        : "Supplied directly by Amrutwell Ayurved on enquiry & packaging."}
                    </div>
                    <div>
                      <span className="font-semibold text-forest">
                        Directions for use:{" "}
                      </span>
                      {product.directions
                        ? product.directions
                        : "Personalised usage guidance is provided by the clinic upon enquiry."}
                    </div>
                    <div>
                      <span className="font-semibold text-forest">Price: </span>
                      {product.price
                        ? product.price
                        : "Available upon clinic enquiry (no online checkout)."}
                    </div>
                  </div>

                  <div className="flex items-start gap-2 text-xs text-charcoal/70">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                    <span>
                      Personal care products are showcased for enquiry only;
                      skin or scalp suitability is best confirmed with our clinic.
                    </span>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5">
                  <Link
                    href={`/book-consultation?category=Product+Enquiry&product=${encodeURIComponent(
                      product.name
                    )}`}
                    onClick={onClose}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-forest-dark"
                  >
                    <ClipboardList className="h-4 w-4 text-gold" aria-hidden="true" />
                    <span>Product Enquiry</span>
                  </Link>

                  <a
                    href={buildWhatsAppUrl(
                      `Hello Amrutwell Ayurved, I would like to enquire about "${product.name}" (${product.category}). Please share availability, ingredients, directions, and pricing details.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-forest/25 bg-white px-5 py-3 text-sm font-medium text-forest transition-colors hover:bg-botanical"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
