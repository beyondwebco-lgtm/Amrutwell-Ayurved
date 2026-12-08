export interface LegalSection {
  title: string;
  paragraphs: string[];
}

export const legalReviewNotice =
  "Draft Legal Notice: Please have all legal policies reviewed and finalised by Amrutwell Ayurved’s authorised representative or legal advisor prior to public launch.";

export const privacyPolicySections: LegalSection[] = [
  {
    title: "1. Overview & Static Website Architecture",
    paragraphs: [
      "Amrutwell Ayurved respects your privacy. This website is an informational static website without user accounts, online payments, or a backend patient database.",
      "We do not collect, store, or process electronic health records, diagnostic reports, or clinical photographs on our web servers.",
    ],
  },
  {
    title: "2. Information You Provide During Consultation Enquiries",
    paragraphs: [
      "When you complete the appointment or product enquiry form on our website, the details you enter (such as your full name, mobile number, preferred consultation category, preferred date, and preferred time) are formatted locally in your browser to prepare an enquiry message for WhatsApp.",
      "We specifically request that you do not submit sensitive medical records, clinical diagnoses, or photographs through website forms.",
    ],
  },
  {
    title: "3. Third-Party Services",
    paragraphs: [
      "Choosing to contact us via WhatsApp, phone call, email, or Google Maps directions connects you to those respective third-party platforms, which operate under their own privacy policies and terms.",
    ],
  },
  {
    title: "4. Contact for Privacy Questions",
    paragraphs: [
      "If you have questions regarding how clinic enquiries are handled, please contact Amrutwell Ayurved directly using the verified phone number or email address listed on our Contact Us page.",
    ],
  },
];

export const termsSections: LegalSection[] = [
  {
    title: "1. Acceptance of Terms",
    paragraphs: [
      "By accessing and browsing the Amrutwell Ayurved website, you agree to these Terms & Conditions and our Medical Disclaimer.",
    ],
  },
  {
    title: "2. Informational Purpose Only",
    paragraphs: [
      "Content describing Panchakarma procedures, Ayurvedic skin care, cosmetic care, hair and scalp care, and personal care products is provided strictly for general educational awareness.",
    ],
  },
  {
    title: "3. Appointments & Confirmations",
    paragraphs: [
      "Submitting an appointment enquiry through the website or via WhatsApp does not automatically guarantee a booking. An appointment is confirmed only after Amrutwell Ayurved reviews availability and sends a direct confirmation.",
    ],
  },
  {
    title: "4. Product Enquiries",
    paragraphs: [
      "Products displayed on this website are presented for informational enquiry only. No online sales, checkout, or payment transactions occur on this site. Availability, ingredient labels, usage instructions, and pricing are confirmed directly by the clinic.",
    ],
  },
  {
    title: "5. Intellectual Property",
    paragraphs: [
      "All brand elements, original copy, and design layouts on this website belong to Amrutwell Ayurved or their respective licensors and may not be reproduced commercially without permission.",
    ],
  },
];

export const medicalDisclaimerSections: LegalSection[] = [
  {
    title: "1. Educational Information Only",
    paragraphs: [
      "All descriptions of Ayurvedic principles, Panchakarma procedures (including Vamana, Virechana, Basti, Nasya, and Raktamokshana), skin concerns, cosmetic skincare, and hair and scalp care on this website are provided solely for educational purposes.",
    ],
  },
  {
    title: "2. Individual Assessment Required",
    paragraphs: [
      "Ayurvedic care is highly individualised. Any decision regarding Panchakarma procedures, herbal formulations, or supportive care requires an in-person or direct clinical assessment by a qualified practitioner.",
      "Availability of specific Panchakarma procedures at the clinic is confirmed during consultation.",
    ],
  },
  {
    title: "3. No Guaranteed Outcomes",
    paragraphs: [
      "Individual responses vary based on constitution, overall health, adherence to guidance, and underlying conditions. Amrutwell Ayurved does not guarantee specific medical cures, hair regrowth, permanent cosmetic outcomes, or zero side effects.",
    ],
  },
  {
    title: "4. Do Not Discontinue Prescribed Medical Treatment",
    paragraphs: [
      "Information on this website is not a substitute for professional medical diagnosis or emergency care. Never disregard conventional medical advice or discontinue prescribed medications without first consulting your treating physician.",
      "If you experience severe symptoms—such as sudden facial or throat swelling, difficulty breathing, spreading skin infection, or acute pain—seek immediate medical attention.",
    ],
  },
];
