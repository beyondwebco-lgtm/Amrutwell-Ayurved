import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { clinicConfig } from "@/config/clinic";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { MotionProvider } from "@/components/motion/MotionPrimitives";
import { StructuredData } from "@/components/sections/StructuredData";

const cormorant = localFont({
  src: [
    {
      path: "./fonts/cormorant-garamond-400-700-normal.woff2",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "./fonts/cormorant-garamond-400-600-italic.woff2",
      weight: "400 600",
      style: "italic",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = localFont({
  src: [
    {
      path: "./fonts/manrope-400-700-normal.woff2",
      weight: "400 700",
      style: "normal",
    },
  ],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(clinicConfig.siteUrl),
  title: {
    default: `${clinicConfig.brandName} | ${clinicConfig.primaryTagline}`,
    template: `%s | ${clinicConfig.brandName}`,
  },
  description:
    "Amrutwell Ayurved has been serving patients since 2010 with authentic Panchakarma procedures, personalised Ayurvedic skin care, cosmetic care, hair & scalp care, and Ayurvedic personal care products.",
  applicationName: clinicConfig.brandName,
  authors: [{ name: clinicConfig.brandName }],
  creator: "Beyond Webco",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-charcoal selection:bg-forest selection:text-ivory">
        <StructuredData />
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <MobileBottomBar />
        </MotionProvider>
      </body>
    </html>
  );
}
