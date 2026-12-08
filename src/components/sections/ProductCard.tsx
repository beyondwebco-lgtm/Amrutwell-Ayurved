"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { MessageCircle, Eye, ClipboardList } from "lucide-react";
import type { ProductItem } from "@/data/products";
import { buildWhatsAppUrl } from "@/config/clinic";

interface ProductCardProps {
  product: ProductItem;
  onOpenDetail: (product: ProductItem) => void;
}

export function ProductCard({ product, onOpenDetail }: ProductCardProps) {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello Amrutwell Ayurved, I would like to enquire about "${product.name}" (${product.category}). Please share availability, ingredients, directions, and pricing details.`
  );

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-forest/12 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-forest/25 hover:shadow-lg"
    >
      <button
        type="button"
        onClick={() => onOpenDetail(product)}
        aria-label={`View details for ${product.name}`}
        className="relative aspect-square w-full overflow-hidden bg-botanical text-left"
      >
        <Image
          src={product.imageSrc}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {product.isTemporaryImage && (
          <span className="absolute left-3 top-3 rounded-full bg-ivory/92 px-3 py-1 text-[11px] font-medium text-forest backdrop-blur-sm">
            Temporary Showcase Image
          </span>
        )}
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-forest/85 px-3 py-1.5 text-xs font-medium text-white opacity-95 backdrop-blur-sm transition-transform group-hover:scale-105">
          <Eye className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
          <span>Details</span>
        </span>
      </button>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
            {product.category}
          </span>
          <h2 className="mt-1.5 font-serif text-2xl font-semibold text-forest">
            {product.name}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-charcoal/80">
            {product.shortDescription}
          </p>

          {/* Optional fields rendered strictly when supplied */}
          {(product.ingredients || product.directions || product.price) && (
            <dl className="mt-4 space-y-2 border-t border-forest/10 pt-3 text-xs text-charcoal/80">
              {product.ingredients && product.ingredients.length > 0 && (
                <div>
                  <dt className="font-semibold text-forest">Ingredients:</dt>
                  <dd>{product.ingredients.join(", ")}</dd>
                </div>
              )}
              {product.directions && (
                <div>
                  <dt className="font-semibold text-forest">Directions for use:</dt>
                  <dd>{product.directions}</dd>
                </div>
              )}
              {product.price && (
                <div>
                  <dt className="font-semibold text-forest">Price:</dt>
                  <dd className="font-medium text-forest">{product.price}</dd>
                </div>
              )}
            </dl>
          )}
        </div>

        <div className="mt-6 space-y-2.5 border-t border-forest/10 pt-4">
          <Link
            href={`/book-consultation?category=Product+Enquiry&product=${encodeURIComponent(
              product.name
            )}`}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-forest px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-forest-dark"
          >
            <ClipboardList className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>Product Enquiry</span>
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-full border border-forest/25 bg-ivory px-4 py-2.5 text-sm font-medium text-forest transition-colors hover:bg-botanical"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp Enquiry</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
