import type { Metadata } from "next";
import { clinicConfig } from "./clinic";

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export const defaultKeywords = [
  "Amrutwell Ayurved",
  "Ayurvedic clinic",
  "Authentic Panchakarma",
  "Ayurvedic skin care",
  "Ayurvedic consultation for psoriasis",
  "Ayurvedic hair and scalp care",
  "Ayurvedic cosmetic care",
  "Ayurvedic personal care products",
];

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: PageSeoOptions): Metadata {
  const canonicalUrl = new URL(path, clinicConfig.siteUrl).toString();
  const fullTitle =
    path === "/" ? title : `${title} | ${clinicConfig.brandName}`;

  return {
    title: fullTitle,
    description,
    keywords: Array.from(new Set([...defaultKeywords, ...keywords])),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      siteName: clinicConfig.brandName,
      title: fullTitle,
      description,
      url: canonicalUrl,
      locale: "en_IN",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${clinicConfig.brandName} — ${clinicConfig.primaryTagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/opengraph-image"],
    },
  };
}
