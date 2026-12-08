"use client";

import { Suspense, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CalendarCheck,
  MessageCircle,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { buildWhatsAppUrl, sanitizeEnquiryText } from "@/config/clinic";

const CONSULTATION_CATEGORIES = [
  "Panchakarma",
  "Skin Care",
  "Cosmetic Care",
  "Hair & Scalp Care",
  "Product Enquiry",
  "General Consultation",
] as const;

type ConsultationCategory = (typeof CONSULTATION_CATEGORIES)[number];

const PREFERRED_TIMES = [
  "Morning (9:30 AM – 1:30 PM)",
  "Evening (4:30 PM – 8:00 PM)",
  "Flexible / Next Available Slot",
] as const;

interface FormErrors {
  fullName?: string;
  mobileNumber?: string;
  category?: string;
  preferredDate?: string;
  preferredTime?: string;
  consent?: string;
}

function ConsultationFormInner({
  defaultCategory = "General Consultation",
}: {
  defaultCategory?: ConsultationCategory;
}) {
  const searchParams = useSearchParams();
  const catParam = searchParams.get("category");
  const prodParam = searchParams.get("product");
  const topicParam = searchParams.get("topic");

  const initialCategory: ConsultationCategory =
    catParam &&
    CONSULTATION_CATEGORIES.includes(catParam as ConsultationCategory)
      ? (catParam as ConsultationCategory)
      : defaultCategory;

  const productReference = prodParam ? sanitizeEnquiryText(prodParam, 80) : "";
  const topicReference = topicParam ? sanitizeEnquiryText(topicParam, 80) : "";

  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [category, setCategory] =
    useState<ConsultationCategory>(initialCategory);
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState<string>(PREFERRED_TIMES[0]);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string | null>(
    null
  );

  const todayIso = new Date().toISOString().split("T")[0];

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    const cleanName = sanitizeEnquiryText(fullName, 80);
    const digitsOnly = mobileNumber.replace(/\D/g, "");

    if (cleanName.length < 2) {
      nextErrors.fullName =
        "Please enter your full name (at least 2 characters).";
    } else if (!/^[a-zA-Z\s.'-]+$/.test(cleanName)) {
      nextErrors.fullName =
        "Please enter a valid name using letters, spaces, periods, or hyphens.";
    }

    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.mobileNumber =
        "Please enter a valid 10 to 15-digit mobile number.";
    }

    if (!CONSULTATION_CATEGORIES.includes(category)) {
      nextErrors.category = "Please select a consultation category.";
    }

    if (!preferredDate) {
      nextErrors.preferredDate = "Please choose a preferred appointment date.";
    } else if (preferredDate < todayIso) {
      nextErrors.preferredDate = "Please select today or a future date.";
    }

    if (!preferredTime) {
      nextErrors.preferredTime = "Please choose a preferred time window.";
    }

    if (!consent) {
      nextErrors.consent =
        "Please confirm consent to send this enquiry via WhatsApp and acknowledge the confirmation notice.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    const cleanName = sanitizeEnquiryText(fullName, 80);
    const cleanPhone = mobileNumber
      .replace(/[^\d+\s-]/g, "")
      .trim()
      .slice(0, 20);
    const lines = [
      "Hello Amrutwell Ayurved,",
      "I would like to request a consultation / enquiry:",
      "",
      `• Full Name: ${cleanName}`,
      `• Mobile Number: ${cleanPhone}`,
      `• Consultation Category: ${category}`,
      ...(topicReference ? [`• Area of Interest: ${topicReference}`] : []),
      ...(productReference ? [`• Product Reference: ${productReference}`] : []),
      `• Preferred Date: ${preferredDate}`,
      `• Preferred Time: ${preferredTime}`,
      "",
      "I understand this appointment is confirmed only after the clinic responds.",
    ];

    const url = buildWhatsAppUrl(lines.join("\n"));
    setSubmittedWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="rounded-3xl border border-forest/15 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
      <div className="border-b border-forest/10 pb-5">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
          Appointment Enquiry
        </span>
        <h2 className="mt-1.5 font-serif text-3xl font-semibold text-forest">
          Request a Consultation
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
          Complete the short form below to prepare your appointment enquiry for
          WhatsApp.{" "}
          <strong className="font-semibold text-forest">
            Please note: an appointment is confirmed only after the clinic
            team responds.
          </strong>
        </p>
      </div>

      <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-sage/40 bg-botanical/60 p-4 text-xs leading-relaxed text-charcoal/85">
        <ShieldCheck
          className="mt-0.5 h-4 w-4 shrink-0 text-forest"
          aria-hidden="true"
        />
        <span>
          For your privacy, do not include medical records, diagnostic reports,
          photographs, or sensitive clinical history in this enquiry form.
        </span>
      </div>

      {(productReference || topicReference) && (
        <div className="mt-4 rounded-xl border border-gold/40 bg-ivory px-4 py-3 text-xs font-medium text-forest">
          {productReference ? (
            <>
              Enquiring regarding product:{" "}
              <span className="font-semibold">{productReference}</span>
            </>
          ) : (
            <>
              Selected consultation topic:{" "}
              <span className="font-semibold">{topicReference}</span>
            </>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="fullName"
              className="block text-sm font-semibold text-forest"
            >
              Full Name <span className="text-red-700">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              maxLength={80}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
              className="mt-1.5 w-full rounded-xl border border-forest/20 bg-ivory/60 px-4 py-3 text-base text-charcoal placeholder:text-charcoal/45 focus:border-forest focus:bg-white focus:outline-none sm:text-sm"
            />
            {errors.fullName && (
              <p
                id="fullName-error"
                className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="mobileNumber"
              className="block text-sm font-semibold text-forest"
            >
              Mobile Number <span className="text-red-700">*</span>
            </label>
            <input
              id="mobileNumber"
              name="mobileNumber"
              type="tel"
              autoComplete="tel"
              required
              maxLength={20}
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              placeholder="Enter 10-digit mobile number"
              aria-invalid={Boolean(errors.mobileNumber)}
              aria-describedby={
                errors.mobileNumber ? "mobileNumber-error" : undefined
              }
              className="mt-1.5 w-full rounded-xl border border-forest/20 bg-ivory/60 px-4 py-3 text-base text-charcoal placeholder:text-charcoal/45 focus:border-forest focus:bg-white focus:outline-none sm:text-sm"
            />
            {errors.mobileNumber && (
              <p
                id="mobileNumber-error"
                className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.mobileNumber}</span>
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="consultationCategory"
            className="block text-sm font-semibold text-forest"
          >
            Preferred Consultation Category <span className="text-red-700">*</span>
          </label>
          <select
            id="consultationCategory"
            name="consultationCategory"
            value={category}
            onChange={(e) => setCategory(e.target.value as ConsultationCategory)}
            aria-invalid={Boolean(errors.category)}
            className="mt-1.5 w-full rounded-xl border border-forest/20 bg-ivory/60 px-4 py-3 text-base text-charcoal focus:border-forest focus:bg-white focus:outline-none sm:text-sm"
          >
            {CONSULTATION_CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="preferredDate"
              className="block text-sm font-semibold text-forest"
            >
              Preferred Appointment Date <span className="text-red-700">*</span>
            </label>
            <input
              id="preferredDate"
              name="preferredDate"
              type="date"
              min={todayIso}
              required
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              aria-invalid={Boolean(errors.preferredDate)}
              aria-describedby={
                errors.preferredDate ? "preferredDate-error" : undefined
              }
              className="mt-1.5 w-full rounded-xl border border-forest/20 bg-ivory/60 px-4 py-3 text-base text-charcoal focus:border-forest focus:bg-white focus:outline-none sm:text-sm"
            />
            {errors.preferredDate && (
              <p
                id="preferredDate-error"
                className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.preferredDate}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="preferredTime"
              className="block text-sm font-semibold text-forest"
            >
              Preferred Time <span className="text-red-700">*</span>
            </label>
            <select
              id="preferredTime"
              name="preferredTime"
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              aria-invalid={Boolean(errors.preferredTime)}
              className="mt-1.5 w-full rounded-xl border border-forest/20 bg-ivory/60 px-4 py-3 text-base text-charcoal focus:border-forest focus:bg-white focus:outline-none sm:text-sm"
            >
              {PREFERRED_TIMES.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              id="consentCheckbox"
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? "consent-error" : undefined}
              className="mt-1 h-4 w-4 rounded border-forest/30 text-forest focus:ring-forest"
            />
            <span className="text-xs leading-relaxed text-charcoal/85">
              I consent to send these enquiry details to Amrutwell Ayurved via
              WhatsApp and understand that my appointment is confirmed only
              after the clinic responds. I have read the{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-forest underline underline-offset-2"
              >
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link
                href="/medical-disclaimer"
                className="font-semibold text-forest underline underline-offset-2"
              >
                Medical Disclaimer
              </Link>
              .
            </span>
          </label>
          {errors.consent && (
            <p
              id="consent-error"
              className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.consent}</span>
            </p>
          )}
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-forest-dark hover:shadow-md"
        >
          <CalendarCheck className="h-4 w-4 text-gold" aria-hidden="true" />
          <span>Send Appointment Enquiry on WhatsApp</span>
        </button>
      </form>

      {submittedWhatsappUrl && (
        <div
          role="status"
          className="mt-6 rounded-2xl border border-forest/20 bg-botanical/70 p-5 space-y-3"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-forest"
              aria-hidden="true"
            />
            <div className="text-sm text-charcoal">
              <p className="font-semibold text-forest">
                WhatsApp Enquiry Prepared
              </p>
              <p className="mt-1 text-xs leading-relaxed text-charcoal/85">
                If WhatsApp did not open automatically in a new tab, use the
                button below. Remember: your appointment is confirmed only once
                Amrutwell Ayurved replies directly.
              </p>
            </div>
          </div>
          <a
            href={submittedWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold text-white hover:bg-forest-dark"
          >
            <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>Open WhatsApp Enquiry</span>
          </a>
        </div>
      )}
    </div>
  );
}

export function ConsultationForm({
  defaultCategory = "General Consultation",
}: {
  defaultCategory?: ConsultationCategory;
}) {
  return (
    <Suspense
      fallback={
        <div className="rounded-3xl border border-forest/15 bg-white p-8 text-sm text-charcoal/70">
          Loading consultation enquiry form...
        </div>
      }
    >
      <ConsultationFormInner defaultCategory={defaultCategory} />
    </Suspense>
  );
}
