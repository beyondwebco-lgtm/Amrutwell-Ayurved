export interface SkinConditionItem {
  id: string;
  name: string;
  shortTagline: string;
  educationalDescription: string;
  commonConcerns: string[];
  consultationApproach: string;
  imageSrc: string;
  imageAlt: string;
  medicalReferralNote?: string;
}

export const skinCarePageData = {
  eyebrow: "Ayurvedic Skin Care",
  heading: "Thoughtful Ayurvedic Care for Skin Health",
  intro:
    "Skin concerns often reflect an interplay of internal digestion, stress, environment, and daily skincare habits. At Amrutwell Ayurved, we offer unhurried consultations focused on supportive Ayurvedic guidance tailored to your skin’s comfort and sensitivity.",
  disclaimerBanner:
    "Educational Overview: Ayurvedic consultations provide supportive, individualised guidance and do not promise guaranteed cures. We encourage coordinating care responsibly with your dermatologist or physician when needed.",
  conditions: [
    {
      id: "eczema",
      name: "Eczema",
      shortTagline:
        "Personalised Ayurvedic supportive care for individuals experiencing eczema-related skin concerns.",
      educationalDescription:
        "Eczema commonly presents as dry, sensitive, or irritated patches of skin that flare in response to weather shifts, stress, or harsh topical products. In Ayurveda, skin sensitivity is explored alongside digestive harmony, hydration, and calming daily routines.",
      commonConcerns: [
        "Dryness, flaking, and persistent itching sensation",
        "Sensitive skin barrier reacting to soaps or seasonal changes",
        "Discomfort affecting rest and daily comfort",
      ],
      consultationApproach:
        "Our consultation reviews flare patterns, dietary triggers, gentle cleansing habits, and calming external or internal Ayurvedic support selected for your skin tolerance.",
      imageSrc: "/images/treatments/skin-care.webp",
      imageAlt: "Fresh soothing aloe vera and green botanicals representing gentle Ayurvedic skin care",
    },
    {
      id: "psoriasis",
      name: "Psoriasis",
      shortTagline:
        "Individualised consultation for psoriasis-related skin and scalp concerns.",
      educationalDescription:
        "Psoriasis is a chronic immune-mediated skin condition often involving well-defined, scaly plaques on elbows, knees, trunk, or scalp. Because symptoms fluctuate over time, supportive care focuses on long-term comfort, trigger awareness, and steady routine habits.",
      commonConcerns: [
        "Thickened, scaly patches on skin or along the hairline",
        "Dryness, tightness, and seasonal flare-ups",
        "Emotional strain from recurring visible skin changes",
      ],
      consultationApproach:
        "We conduct a detailed Prakriti evaluation, review diet and stress rhythms, and discuss supportive Ayurvedic skin regimens alongside your ongoing dermatological care.",
      imageSrc: "/images/about/tradition-care.webp",
      imageAlt: "Traditional Ayurvedic botanicals and natural linen representing calming holistic skin care",
    },
    {
      id: "vitiligo",
      name: "Vitiligo",
      shortTagline:
        "Consultation and supportive Ayurvedic care for individuals living with vitiligo.",
      educationalDescription:
        "Vitiligo involves loss of skin pigment in patches when pigment-producing cells slow or stop functioning. Response varies greatly between individuals, making honest expectations and patient-centred support essential.",
      commonConcerns: [
        "Gradual appearance of lighter or depigmented skin patches",
        "Sun sensitivity in affected areas",
        "Seeking grounded, non-sensational guidance on supportive routines",
      ],
      consultationApproach:
        "Consultations focus on gentle dietary and lifestyle assessment, sun-care awareness, and traditional Ayurvedic supportive measures tailored carefully without unrealistic promises.",
      imageSrc: "/images/panchakarma/herbal-oils-vessels.webp",
      imageAlt: "Traditional brass bowls with herbal oils and botanical leaves",
    },
    {
      id: "fungal-infections",
      name: "Fungal Infections",
      shortTagline:
        "Assessment and guidance for fungal skin concerns, with appropriate medical referral where necessary.",
      educationalDescription:
        "Superficial fungal skin concerns thrive in warm, humid conditions and skin folds. Accurate identification matters—especially when infections are widespread, recurrent, or previously treated with unprescribed steroid creams.",
      commonConcerns: [
        "Circular or itchy rashes in warm or moist areas",
        "Recurring discomfort due to humidity, tight fabrics, or incomplete care",
        "Confusion over topical products that temporarily mask redness",
      ],
      consultationApproach:
        "We assess hygiene habits, breathable clothing, and supportive Ayurvedic skin care, and provide prompt medical or dermatological referral whenever targeted antifungal diagnosis or therapy is required.",
      medicalReferralNote:
        "Widespread, painful, or persistent fungal infections require confirmed medical diagnosis and appropriate antimicrobial therapy.",
      imageSrc: "/images/hero/ayurveda-hero.webp",
      imageAlt: "Fresh neem leaves and traditional Ayurvedic herbs used for cleansing care",
    },
    {
      id: "urticaria",
      name: "Urticaria",
      shortTagline:
        "Personalised consultation for recurring hives and related skin concerns.",
      educationalDescription:
        "Urticaria (hives) appears as raised, itchy welts that may shift locations and vary from acute episodes to longer-lasting patterns. Identifying food, environmental, temperature, or stress-related triggers is central to management.",
      commonConcerns: [
        "Sudden itchy welts or redness appearing on the skin",
        "Triggers linked to foods, heat, cold, or emotional stress",
        "Disruption to sleep and daily activities",
      ],
      consultationApproach:
        "Our consultation maps dietary patterns, digestive reactivity, and calming Pitta-Vata balancing habits. Severe swelling of the lips, throat, or breathing difficulty requires immediate emergency medical attention.",
      medicalReferralNote:
        "Any acute hives accompanied by facial swelling or difficulty breathing is a medical emergency—seek urgent hospital care immediately.",
      imageSrc: "/images/treatments/cosmetic-care.webp",
      imageAlt: "Cooling botanical skincare ingredients and clay bowl on natural stone",
    },
  ] as SkinConditionItem[],
} as const;

export interface CosmeticConcernItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  realisticGoal: string;
  consultationFocus: string[];
  imageSrc: string;
  imageAlt: string;
}

export const cosmeticCarePageData = {
  eyebrow: "Cosmetic Skin Care",
  heading: "Personalised Care for Your Natural Beauty",
  intro:
    "Healthy skin looks balanced, calm, and well-nourished rather than artificially altered. Our cosmetic care consultations address common complexion concerns through individualised Ayurvedic routines, gentle botanical ingredients, and realistic skincare goals.",
  concerns: [
    {
      id: "acne",
      title: "Acne",
      subtitle: "Calming Blemishes & Excess Oil Balance",
      description:
        "Breakouts can stem from excess sebum, clogged pores, stress, dietary patterns, or harsh over-cleansing. We evaluate your skin type and daily routine to restore calm balance.",
      realisticGoal: "Goal: Fewer recurring flare-ups and calmer, less irritated skin texture.",
      consultationFocus: [
        "Skin-type and trigger review (diet, stress, skincare products)",
        "Gentle cleansing and non-comedogenic botanical support",
        "Realistic routine pacing without aggressive peeling",
      ],
      imageSrc: "/images/treatments/cosmetic-care.webp",
      imageAlt: "Natural herbal clay mask and botanical cosmetic skincare setup",
    },
    {
      id: "acne-scars",
      title: "Acne Scars",
      subtitle: "Supporting Post-Blemish Tone & Texture",
      description:
        "Post-acne marks and textural unevenness take patience to soften. Understanding whether marks are flat discolouration or deeper textural scars helps set honest expectations.",
      realisticGoal: "Goal: Gradual evening of surface tone and healthier skin barrier resilience.",
      consultationFocus: [
        "Distinguishing pigment marks from deeper textural scarring",
        "Consistent sun protection and barrier-nourishing botanicals",
        "Referral guidance if procedural dermatology is desired for deep scars",
      ],
      imageSrc: "/images/products/face-packs.webp",
      imageAlt: "Botanical face pack powder with dried rose petals for gentle skin nourishment",
    },
    {
      id: "hyperpigmentation",
      title: "Hyperpigmentation",
      subtitle: "Even-Toned Complexion Support",
      description:
        "Sun exposure, inflammation, and friction can trigger localised darkening. Ayurvedic cosmetic care focuses on soothing skin inflammation while encouraging consistent sun discipline.",
      realisticGoal: "Goal: Gradual brightening of uneven patches and prevention of further darkening.",
      consultationFocus: [
        "Review of sun habits, skincare actives, and irritation sources",
        "Gentle botanical ubtans and soothing complexion care",
        "Long-term maintenance rather than harsh bleaching agents",
      ],
      imageSrc: "/images/treatments/skin-care.webp",
      imageAlt: "Aloe vera and natural plant ingredients for calm complexion support",
    },
    {
      id: "melasma",
      title: "Melasma",
      subtitle: "Sensitive, Long-Term Pigment Care",
      description:
        "Melasma presents as symmetrical brown or greyish-brown patches—often influenced by sun, heat, and hormonal factors. Because melasma can recur easily, gentle long-term management is key.",
      realisticGoal: "Goal: Careful pigment control and protecting sensitive skin from heat or harsh triggers.",
      consultationFocus: [
        "Identifying UV, heat, and cosmetic sensitizers",
        "Mild, non-irritating Ayurvedic skincare guidance",
        "Clear expectation-setting regarding gradual, ongoing maintenance",
      ],
      imageSrc: "/images/products/facial-kit.webp",
      imageAlt: "Minimalist botanical facial care jars arranged in warm natural light",
    },
  ] as CosmeticConcernItem[],
} as const;

export interface HairScalpConcern {
  id: string;
  name: string;
  category: "Cosmetic Hair Care" | "Scalp Care & Clinical Assessment";
  description: string;
  approachNote: string;
  requiresClinicalAssessment: boolean;
}

export const hairScalpPageData = {
  eyebrow: "Hair & Scalp Care",
  heading: "Ayurvedic Care for Hair & Scalp Wellness",
  intro:
    "Hair texture and scalp health deserve distinct kinds of attention. At Amrutwell Ayurved, we clearly separate everyday cosmetic hair nourishment from underlying scalp conditions that require careful professional assessment.",
  heroImage: {
    src: "/images/treatments/hair-scalp-care.webp",
    alt: "Herbal hair oil dropper bottle, fresh botanical leaves, and wooden comb on natural linen",
  },
  distinctionNotice: {
    cosmeticTitle: "Cosmetic Hair Care",
    cosmeticText:
      "Focuses on hair shaft softness, frizz control, moisture balance, and gentle cleansing routines using herbal washes, serums, and conditioning habits.",
    medicalTitle: "Medical Scalp Conditions",
    medicalText:
      "Persistent scaling, painful bumps, patchy hair loss, or contagious scalp concerns require professional assessment—and where needed, coordinated medical care—rather than cosmetic products alone.",
  },
  concerns: [
    {
      id: "hair-thinning",
      name: "Hair Thinning",
      category: "Scalp Care & Clinical Assessment",
      description:
        "Increased shedding or reduced hair density can relate to nutrition, stress, hormonal shifts, post-illness recovery, or hereditary patterns.",
      approachNote:
        "Consultation evaluates lifestyle, nutritional habits, scalp condition, and realistic supportive measures without guaranteeing hair regrowth.",
      requiresClinicalAssessment: true,
    },
    {
      id: "frizzy-hair",
      name: "Frizzy Hair",
      category: "Cosmetic Hair Care",
      description:
        "Dryness, humidity, heat styling, or harsh detergents can leave hair strands rough, dull, and difficult to manage.",
      approachNote:
        "Guidance on gentle herbal washes, nourishing oiling techniques, protective combing, and suitable botanical hair serums.",
      requiresClinicalAssessment: false,
    },
    {
      id: "dry-scalp",
      name: "Dry Scalp",
      category: "Cosmetic Hair Care",
      description:
        "Tightness and fine, dry flaking often caused by low moisture, frequent hot-water washing, or overly stripping shampoos.",
      approachNote:
        "Personalised scalp hydration routines, mild herbal cleansing, and soothing oil selection tailored to seasonal comfort.",
      requiresClinicalAssessment: false,
    },
    {
      id: "dandruff",
      name: "Dandruff",
      category: "Scalp Care & Clinical Assessment",
      description:
        "Oily or dry scalp flaking accompanied by itching that often worsens with stress, humidity, or product buildup.",
      approachNote:
        "Evaluation of scalp oiliness, wash frequency, and targeted Ayurvedic scalp care—or medical advice when seborrheic flares persist.",
      requiresClinicalAssessment: true,
    },
    {
      id: "scalp-psoriasis",
      name: "Scalp Psoriasis",
      category: "Scalp Care & Clinical Assessment",
      description:
        "Well-defined, raised scaly patches along the scalp or hairline that require gentle, non-scratching care and clinician guidance.",
      approachNote:
        "Individualised Ayurvedic consultation focused on soothing comfort and coordinated long-term management alongside medical care.",
      requiresClinicalAssessment: true,
    },
    {
      id: "folliculitis",
      name: "Folliculitis",
      category: "Scalp Care & Clinical Assessment",
      description:
        "Inflamed, tender bumps around hair follicles on the scalp that can be triggered by sweat, friction, or microbial infection.",
      approachNote:
        "Requires professional assessment to avoid occlusive oils on active lesions and refer for targeted medical treatment when infection is present.",
      requiresClinicalAssessment: true,
    },
    {
      id: "head-lice",
      name: "Head Lice Concerns",
      category: "Scalp Care & Clinical Assessment",
      description:
        "A common, easily transmitted scalp concern causing persistent itching—especially around the nape and behind the ears.",
      approachNote:
        "Practical, hygienic scalp assessment and safe, evidence-aligned guidance on mechanical combing and appropriate management for the household.",
      requiresClinicalAssessment: true,
    },
  ] as HairScalpConcern[],
} as const;
