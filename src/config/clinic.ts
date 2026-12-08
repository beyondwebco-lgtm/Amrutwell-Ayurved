export interface WorkingHoursEntry {
  days: string;
  hours: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  patientInitialsOrName: string;
  careCategory: string;
  consented: boolean;
}

export interface PractitionerProfileConfig {
  isPublished: boolean;
  name: string;
  role: string;
  qualifications: string;
  registrationDetails: string;
  experienceNote: string;
  bio: string;
  photoSrc?: string;
}

export const clinicConfig = {
  brandName: "Amrutwell Ayurved",
  establishedYear: 2010,
  primaryTagline: "Rooted in Ayurveda. Dedicated to Your Well-being.",
  alternativeTagline: "Ancient Wisdom. Personalised Care. Holistic Well-being.",
  footerCredit: "Designed & Developed by Beyond Webco.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://amrutwellayurved.com",
  contact: {
    /**
     * Replace these clinic contact fields with verified clinic phone, WhatsApp,
     * email, address, and Google Maps URL before final launch.
     */
    phoneDisplay: "+91 98200 00000",
    phoneHref: "tel:+919820000000",
    whatsappNumber: "919820000000",
    whatsappDisplay: "+91 98200 00000",
    email: "care@amrutwellayurved.com",
    addressLines: [
      "Amrutwell Ayurved Clinic",
      "Verified Clinic Street Address — Update in src/config/clinic.ts",
      "City & Postal Code — Confirmed Location Pending",
    ],
    workingHours: [
      { days: "Monday – Saturday", hours: "9:30 AM – 1:30 PM & 4:30 PM – 8:00 PM" },
      { days: "Sunday", hours: "By Prior Appointment Only" },
    ] as WorkingHoursEntry[],
    googleMapsEmbedUrl: "",
    googleMapsDirectionsUrl: "https://www.google.com/maps/search/?api=1&query=Amrutwell+Ayurved",
    isContactVerified: false,
  },
  practitioner: {
    isPublished: false,
    name: "Lead Ayurvedic Physician",
    role: "Ayurvedic Consultation & Panchakarma Guidance",
    qualifications: "Verified B.A.M.S. / Postgraduate Credentials — Update upon clinic confirmation",
    registrationDetails: "State Ayurvedic Council Registration — Update upon clinic confirmation",
    experienceNote: "Dedicated to personalised Ayurvedic clinical care since 2010.",
    bio: "Practitioner name, verified academic qualifications, medical council registration details, and a clinic-supplied portrait will be published here once confirmed by Amrutwell Ayurved.",
  } as PractitionerProfileConfig,
  /**
   * Populate only with genuine, explicitly consented patient testimonials
   * supplied by the clinic. When empty, the Testimonials section stays hidden.
   */
  testimonials: [] as TestimonialItem[],
} as const;

/**
 * Sanitizes text input to strip control characters and excess whitespace
 * before constructing a WhatsApp URL.
 */
export function sanitizeEnquiryText(input: string, maxLength = 120): string {
  return input
    .replace(/[\u0000-\u001F\u007F<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

/**
 * Builds a safe external WhatsApp redirect URL with a prefilled enquiry message.
 */
export function buildWhatsAppUrl(message: string): string {
  const cleanDigits = clinicConfig.contact.whatsappNumber.replace(/\D/g, "");
  const cleanMessage = message.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "").trim();
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(cleanMessage)}`;
}
