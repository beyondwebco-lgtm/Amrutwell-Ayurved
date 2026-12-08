import type { Metadata } from "next";
import { createPageMetadata } from "@/config/seo";
import { clinicConfig } from "@/config/clinic";
import { homeFaqs } from "@/data/home";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { AboutSplit } from "@/components/sections/AboutSplit";
import { SpecialisationsSection } from "@/components/sections/SpecialisationsSection";
import { ApproachTimeline } from "@/components/sections/ApproachTimeline";
import { ClinicGallerySection } from "@/components/sections/ClinicGallerySection";
import { ProductsShowcaseCarousel } from "@/components/sections/ProductsShowcaseCarousel";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = createPageMetadata({
  title: `${clinicConfig.brandName} | ${clinicConfig.primaryTagline}`,
  description:
    "Amrutwell Ayurved has served patients since 2010 with authentic Panchakarma procedures, Ayurvedic skin care, cosmetic care, hair & scalp care, and personal care products.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <AboutSplit />
      <ClinicGallerySection />
      <SpecialisationsSection />
      <ApproachTimeline />
      <ProductsShowcaseCarousel />
      <WhyChooseSection />
      <TestimonialsSection />
      <FaqAccordion items={homeFaqs} />
      <FinalCta />
    </>
  );
}
