import type { FaqItem } from "./home";

export interface ClassicalProcedure {
  id: string;
  sanskritName: string;
  subtitle: string;
  summary: string;
  traditionalRole: string;
  considerationNote: string;
}

export const panchakarmaPageData = {
  eyebrow: "Traditional Ayurvedic Care",
  heading: "Authentic Panchakarma — Traditional Ayurvedic Care",
  intro:
    "Panchakarma is one of Ayurveda’s most respected classical frameworks—comprising five distinct restorative procedures traditionally aimed at re-establishing internal harmony. At Amrutwell Ayurved, every Panchakarma recommendation begins with a thorough individual assessment rather than a one-size-fits-all package.",
  heroImage: {
    src: "/images/gallery/shirodhara-swedana-suite.webp",
    alt: "Amrutwell Ayurved Panchakarma suite featuring wooden droni, brass Shirodhara vessel, and Swedana chamber",
  },
  vesselsImage: {
    src: "/images/panchakarma/herbal-oils-vessels.webp",
    alt: "Traditional brass vessels with warm Ayurvedic herbal tailam oils and fresh medicinal leaves",
  },
  principles: [
    {
      title: "Rooted in Dosha Balance",
      description:
        "Classical Ayurveda describes health as a dynamic balance between Vata, Pitta, and Kapha. Panchakarma procedures are selected according to individual constitution (Prakriti), seasonal timing, and digestive strength (Agni).",
    },
    {
      title: "Individual Consultation First",
      description:
        "A careful clinical consultation assesses age, vitality, medical history, and current medications before determining whether a procedure—or gentler supportive care—is appropriate.",
    },
    {
      title: "Confirmed Clinic Availability",
      description:
        "The five procedures described below provide an educational overview of classical Panchakarma. Availability of specific procedures at the clinic is confirmed personally during your consultation.",
    },
  ],
  classicalNotice:
    "Informational Overview: The descriptions below introduce the five classical procedures of Ayurveda. Please confirm with our clinic during your consultation which specific procedures are currently offered and medically appropriate for your individual needs.",
  procedures: [
    {
      id: "vamana",
      sanskritName: "Vamana",
      subtitle: "Classical Upper-Tract Cleansing Procedure",
      summary:
        "Traditionally described in Ayurvedic texts for Kapha-predominant imbalances under strict clinical supervision.",
      traditionalRole:
        "Preceded by preparatory oleation and gentle warming protocols, Vamana is classically considered only when vitality and clinical indicators are clearly suitable.",
      considerationNote: "Requires thorough pre-screening; not suitable for all individuals.",
    },
    {
      id: "virechana",
      sanskritName: "Virechana",
      subtitle: "Classical Gentle Purgation Procedure",
      summary:
        "Traditionally associated with balancing Pitta-related patterns through guided herbal formulations after proper internal preparation.",
      traditionalRole:
        "Evaluated carefully for digestive capacity and individual comfort, followed by a structured restorative diet.",
      considerationNote: "Protocol and herbs are tailored strictly after clinician assessment.",
    },
    {
      id: "basti",
      sanskritName: "Basti",
      subtitle: "Medicated Enema Therapy (Kashaya & Sneha)",
      summary:
        "Described in classical Ayurveda as a foundational supportive approach for Vata balance using herbal decoctions or medicated oils.",
      traditionalRole:
        "Administered in thoughtfully paced schedules based on individual strength, comfort, and clinical evaluation.",
      considerationNote: "Formulation type and course length depend on consultation findings.",
    },
    {
      id: "nasya",
      sanskritName: "Nasya",
      subtitle: "Nasal Administration of Herbal Oils",
      summary:
        "A gentle traditional procedure involving measured drops of herbal oils or preparations administered through the nasal passages.",
      traditionalRole:
        "Classically linked with supportive care for the head, sinus, and sensory regions, accompanied by mild facial massage and warm inhalation.",
      considerationNote: "Assessed individually for nasal comfort and suitability.",
    },
    {
      id: "raktamokshana",
      sanskritName: "Raktamokshana",
      subtitle: "Classical Bloodletting Tradition",
      summary:
        "Mentioned in classical Ayurvedic literature as a specialised procedure historically considered for specific localised Pitta and Rakta concerns.",
      traditionalRole:
        "Because of its specialised clinical nature, classical texts restrict it strictly to select indications determined by qualified practitioners.",
      considerationNote: "Informational reference; availability and suitability must be confirmed directly with the clinic.",
    },
  ] as ClassicalProcedure[],
  phases: [
    {
      phase: "01 · Purvakarma (Preparation)",
      title: "Preparing the Body Gently",
      points: [
        "Individual assessment of diet, sleep, digestion, and medical history.",
        "Snehana (internal or external oil application) and Swedana (gentle herbal steam) where appropriate.",
        "Clear guidance on light, nourishing meals ahead of scheduled sessions.",
      ],
    },
    {
      phase: "02 · Pradhanakarma (Core Procedure)",
      title: "Guided Traditional Care",
      points: [
        "Only the specific procedure(s) confirmed suitable for your constitution are scheduled.",
        "Attentive monitoring of comfort, hydration, and physical response throughout.",
        "Calm, unhurried environment designed for physical and mental ease.",
      ],
    },
    {
      phase: "03 · Paschatkarma (Aftercare)",
      title: "Gradual Restoration (Samsarjana Krama)",
      points: [
        "Step-by-step dietary guidance transitioning smoothly back to regular meals.",
        "Rest, warmth, and avoidance of excessive exertion during recovery days.",
        "Follow-up review to support sustainable daily habits afterwards.",
      ],
    },
  ],
  faqs: [
    {
      question: "Are all five Panchakarma procedures performed on every patient?",
      answer:
        "No. Classical Ayurveda never prescribes all five procedures uniformly. A qualified consultation identifies whether a single procedure, preparatory therapy, or non-procedural herbal and lifestyle care is most appropriate and safe.",
    },
    {
      question: "Is Panchakarma a medically proven cure or detox?",
      answer:
        "In Ayurveda, Panchakarma is a traditional system of restorative care grounded in classical principles. While many individuals report feeling lighter and more balanced, it should not be viewed as a scientifically guaranteed detoxification cure or a substitute for urgent medical treatment.",
    },
    {
      question: "How should I prepare for a Panchakarma consultation?",
      answer:
        "Simply bring a clear list of your current health concerns, daily routine, and any ongoing medications. Please avoid discontinuing prescribed medicines before speaking with both your treating doctor and our Ayurvedic consultant.",
    },
    {
      question: "How long does a typical Panchakarma plan take?",
      answer:
        "Duration varies considerably depending on the procedure selected, preparation days, and post-procedure recovery needs. Your clinician outlines a realistic timeline only after your initial evaluation.",
    },
  ] as FaqItem[],
} as const;
