export const heroData = {
  eyebrow: "Authentic Ayurvedic Care Since 2010",
  heading: "Discover the Wisdom of Ayurveda",
  description:
    "Experience personalised Ayurvedic care through authentic Panchakarma procedures, specialised skin and hair care, and thoughtfully selected wellness products.",
  primaryCta: {
    label: "Book a Consultation",
    href: "/book-consultation",
  },
  secondaryCta: {
    label: "Explore Our Treatments",
    href: "/treatments",
  },
  image: {
    src: "/images/hero/ayurveda-hero.webp",
    alt: "Traditional Ayurvedic herbal oils, fresh medicinal leaves, and mortar and pestle arranged in warm natural light",
  },
} as const;

export const trustHighlights = [
  "Serving Since 2010",
  "Authentic Panchakarma",
  "Personalised Ayurvedic Care",
  "Specialised Skin & Hair Care",
  "Ayurvedic Personal Care Products",
] as const;

export const aboutHomeData = {
  eyebrow: "Our Practice",
  heading: "A Tradition of Care Since 2010",
  paragraphs: [
    "At Amrutwell Ayurved, we bring the traditional principles of Ayurveda into personalised wellness and healthcare. Our practice focuses on authentic Panchakarma procedures, Ayurvedic approaches to skin and scalp concerns, cosmetic care and personal care products.",
    "We believe in understanding individual needs and providing care through a thoughtful, holistic approach.",
  ],
  ctaLabel: "Read More",
  ctaHref: "/about",
  image: {
    src: "/images/about/tradition-care.webp",
    alt: "Traditional Ayurvedic botanicals, brass vessels, and unbleached linen in a serene wellness space",
  },
} as const;

export interface SpecialisationCardData {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

export const specialisationsData: SpecialisationCardData[] = [
  {
    id: "panchakarma",
    number: "01",
    title: "Authentic Panchakarma",
    subtitle: "Classical Shodhana Care",
    description:
      "Traditional five-fold Ayurvedic procedures guided by individual Prakriti and clinical assessment before every plan.",
    href: "/panchakarma",
    imageSrc: "/images/panchakarma/panchakarma-suite.webp",
    imageAlt: "Serene traditional Ayurvedic Panchakarma therapy room with seasoned wooden treatment table and natural light",
  },
  {
    id: "skin-care",
    number: "02",
    title: "Ayurvedic Skin Care",
    subtitle: "Supportive Dermatology",
    description:
      "Thoughtful, individualised consultations for recurring skin concerns including eczema, psoriasis, vitiligo, urticaria, and fungal concerns.",
    href: "/treatments/skin-care",
    imageSrc: "/images/treatments/skin-care.webp",
    imageAlt: "Fresh aloe vera and soothing botanical leaves used in traditional Ayurvedic skin care",
  },
  {
    id: "cosmetic-care",
    number: "03",
    title: "Cosmetic Skin Care",
    subtitle: "Natural Radiance & Balance",
    description:
      "Realistic, personalised Ayurvedic skin care for acne, post-acne marks, uneven tone, hyperpigmentation, and melasma.",
    href: "/treatments/cosmetic-care",
    imageSrc: "/images/treatments/cosmetic-care.webp",
    imageAlt: "Natural botanical clay bowl and herbal skincare ingredients on warm stone",
  },
  {
    id: "hair-scalp",
    number: "04",
    title: "Hair & Scalp Care",
    subtitle: "Cosmetic & Scalp Assessment",
    description:
      "Distinguishing everyday hair care from scalp conditions requiring professional evaluation, from frizz and dryness to dandruff and scalp psoriasis.",
    href: "/treatments/hair-scalp-care",
    imageSrc: "/images/treatments/hair-scalp-care.webp",
    imageAlt: "Herbal hair oil dropper bottle with botanical sprigs and wooden comb",
  },
];

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
}

export const approachSteps: ApproachStep[] = [
  {
    step: "01",
    title: "Personal Consultation",
    description:
      "Every journey begins with an unhurried one-on-one conversation to understand your symptoms, daily routine, dietary habits, and medical history.",
  },
  {
    step: "02",
    title: "Individual Assessment",
    description:
      "Your Prakriti (constitution) and Vikriti (current imbalance) are carefully evaluated to determine safe, appropriate next steps.",
  },
  {
    step: "03",
    title: "Personalised Care Plan",
    description:
      "We outline realistic goals spanning lifestyle guidance, supportive Ayurvedic routines, Panchakarma suitability, or targeted skin and scalp care.",
  },
  {
    step: "04",
    title: "Follow-up & Wellness Guidance",
    description:
      "Regular check-ins help refine your daily regimen, adapt to seasonal shifts, and coordinate responsibly alongside any ongoing medical care.",
  },
];

export const whyChoosePoints = [
  {
    title: "Serving patients since 2010",
    detail: "Over a decade of steady, patient-centred Ayurvedic practice built on trust and clinical consistency.",
  },
  {
    title: "Authentic Ayurvedic approach",
    detail: "Grounded in classical Ayurvedic texts and traditional preparation standards rather than short-lived trends.",
  },
  {
    title: "Personalised consultations",
    detail: "Individual constitution, comfort, and realistic expectations guide every recommendation.",
  },
  {
    title: "Specialised skin and scalp care",
    detail: "Dedicated pathways for chronic skin concerns, cosmetic skincare, and professional scalp evaluations.",
  },
  {
    title: "Ayurvedic personal care products",
    detail: "Curated daily face packs, herbal hair washes, hair serums, and natural personal care essentials.",
  },
  {
    title: "Focus on holistic well-being",
    detail: "Addressing diet, daily rhythm (Dinacharya), stress balance, and gentle long-term wellness habits.",
  },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const homeFaqs: FaqItem[] = [
  {
    question: "What is Panchakarma?",
    answer:
      "In classical Ayurveda, Panchakarma refers to five traditional cleansing and restorative procedures—Vamana, Virechana, Basti, Nasya, and Raktamokshana—intended to support systemic balance. Each procedure requires careful preparation (Purvakarma) and aftercare (Paschatkarma) under qualified clinical supervision.",
  },
  {
    question: "Do I need a consultation before Panchakarma?",
    answer:
      "Yes. A personal consultation and individual assessment are essential before any Panchakarma procedure. Not every procedure is suitable for every person or health condition; your clinician determines suitability, timing, and which specific clinic procedures are appropriate for you.",
  },
  {
    question: "What skin concerns can I consult about?",
    answer:
      "You can consult our practice for supportive Ayurvedic care regarding eczema, psoriasis, vitiligo, urticaria (hives), and fungal skin concerns, as well as cosmetic skin concerns such as acne, post-acne marks, hyperpigmentation, and melasma. Where needed, we also advise appropriate medical referral.",
  },
  {
    question: "Do you provide hair and scalp consultations?",
    answer:
      "Yes. We offer consultations covering both cosmetic hair care concerns—such as frizzy hair, dryness, and hair thinning appearance—and scalp concerns like dandruff, dry scalp, scalp psoriasis, folliculitis, and head lice concerns that benefit from clinical evaluation.",
  },
  {
    question: "Can I purchase Ayurvedic products?",
    answer:
      "Yes. We showcase our range of Ayurvedic personal care products—including face packs, herbal hair wash, hair colour, hair serums, facial kits, and hair wax powder—on our Products page. Because we do not process online payments, you can submit a Product Enquiry or reach us directly via WhatsApp for availability and guidance.",
  },
  {
    question: "How can I book an appointment?",
    answer:
      "You can request an appointment through our Book Consultation page by sharing your name, contact number, preferred category, date, and time. Your enquiry opens directly on WhatsApp, and your appointment is confirmed once our clinic team responds.",
  },
  {
    question: "Can Ayurvedic care be used alongside conventional medical treatment?",
    answer:
      "Many patients explore Ayurvedic lifestyle and supportive care alongside their existing healthcare. Please always inform both your Ayurvedic consultant and your treating physician about any medications or therapies you are currently using, and never discontinue prescribed medical treatment without consulting your doctor.",
  },
];

export const finalCtaData = {
  heading: "Begin Your Journey Towards Holistic Well-being",
  description:
    "Connect with Amrutwell Ayurved for personalised Ayurvedic consultation and wellness guidance.",
  primaryLabel: "Book Consultation",
  primaryHref: "/book-consultation",
  secondaryLabel: "Contact on WhatsApp",
} as const;
