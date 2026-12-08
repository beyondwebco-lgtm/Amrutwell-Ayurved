export interface NavChildItem {
  label: string;
  href: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChildItem[];
}

export const mainNavigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Panchakarma", href: "/panchakarma" },
  {
    label: "Treatments",
    href: "/treatments",
    children: [
      {
        label: "Skin Care",
        href: "/treatments/skin-care",
        description: "Supportive Ayurvedic consultation for eczema, psoriasis, vitiligo, fungal concerns, and urticaria.",
      },
      {
        label: "Cosmetic Care",
        href: "/treatments/cosmetic-care",
        description: "Personalised herbal care for acne, acne marks, hyperpigmentation, and melasma.",
      },
      {
        label: "Hair & Scalp Care",
        href: "/treatments/hair-scalp-care",
        description: "Cosmetic hair care and professional scalp assessment for thinning, dandruff, and scalp conditions.",
      },
    ],
  },
  { label: "Our Products", href: "/products" },
  { label: "Contact Us", href: "/contact" },
];

export const footerNavigation = {
  practice: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Authentic Panchakarma", href: "/panchakarma" },
    { label: "Our Products", href: "/products" },
    { label: "Contact Us", href: "/contact" },
    { label: "Book Consultation", href: "/book-consultation" },
  ],
  treatments: [
    { label: "All Treatments", href: "/treatments" },
    { label: "Ayurvedic Skin Care", href: "/treatments/skin-care" },
    { label: "Cosmetic Skin Care", href: "/treatments/cosmetic-care" },
    { label: "Hair & Scalp Care", href: "/treatments/hair-scalp-care" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Medical Disclaimer", href: "/medical-disclaimer" },
  ],
} as const;
