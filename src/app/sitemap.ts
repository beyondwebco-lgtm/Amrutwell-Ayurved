import type { MetadataRoute } from "next";
import { clinicConfig } from "@/config/clinic";

const routes = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
  { path: "/about", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/panchakarma", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/treatments", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/treatments/skin-care", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/treatments/cosmetic-care", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/treatments/hair-scalp-care", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/products", priority: 0.85, changeFrequency: "weekly" as const },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/book-consultation", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/terms-and-conditions", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/medical-disclaimer", priority: 0.3, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-12-08";
  return routes.map((route) => ({
    url: new URL(route.path, clinicConfig.siteUrl).toString(),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
