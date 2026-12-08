import type { Metadata } from "next";
import { Info } from "lucide-react";
import { createPageMetadata } from "@/config/seo";
import { PageBanner } from "@/components/layout/PageBanner";
import { ProductCatalogue } from "@/components/sections/ProductCatalogue";
import { StructuredData } from "@/components/sections/StructuredData";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = createPageMetadata({
  title: "Our Products",
  description:
    "Explore Amrutwell Ayurved personal care products including Ayurvedic Face Packs, Hair Wash, Hair Colour, Hair Serums, Facial Kits, and Hair Wax Powder. Enquiry via clinic or WhatsApp.",
  path: "/products",
  keywords: [
    "Ayurvedic personal care products",
    "Ayurvedic Face Packs",
    "Ayurvedic Hair Wash",
    "Ayurvedic Facial Kits",
  ],
});

export default function ProductsPage() {
  return (
    <>
      <StructuredData includeProducts />

      <PageBanner
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Products" }]}
        eyebrow="Ayurvedic Personal Care"
        heading="Our Ayurvedic Personal Care Range"
        description="Thoughtfully selected personal care categories for daily face and hair rituals. Click any product for details or connect with our clinic directly—no online checkout required."
      />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-start gap-3 rounded-2xl border border-gold/45 bg-white p-4 text-xs leading-relaxed text-charcoal/85 sm:p-5 sm:text-sm">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
            <p>
              <strong>Enquiry-Only Catalogue:</strong> Product photography shown
              here uses clearly labelled temporary showcase images until final
              studio product photos are supplied. Full ingredient lists,
              directions for use, and current pricing are shared directly upon
              clinic enquiry or packaging review.
            </p>
          </div>

          <ProductCatalogue />
        </div>
      </section>

      <FinalCta
        heading="Need Guidance Choosing the Right Product?"
        description="Speak with Amrutwell Ayurved for skin-type or hair-type suitability before choosing a personal care product."
        whatsappMessage="Hello Amrutwell Ayurved, I would like guidance on your Ayurvedic personal care products."
      />
    </>
  );
}
