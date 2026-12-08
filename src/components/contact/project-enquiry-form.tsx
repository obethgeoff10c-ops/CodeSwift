"use client";

import * as React from "react";
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Layers,
  Loader2,
  MessageCircle,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import {
  BUDGET_CHOICES,
  INDUSTRY_CHOICES,
  SERVICE_CHOICES,
  TIMELINE_CHOICES,
  getWhatsAppUrl,
} from "@/lib/contact-config";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  whatsapp: string;
  country: string;
  businessName: string;
  industry: string;
  website: string;
  serviceCategory: string;
  projectDescription: string;
  currentChallenge: string;
  desiredFeatures: string;
  timeline: string;
  budget: string;
  privacyConsent: boolean;
  honeypot: string;
}

const INITIAL_STATE: FormState = {
  fullName: "",
  email: "",
  phone: "",
  whatsapp: "",
  country: "",
  businessName: "",
  industry: "",
  website: "",
  serviceCategory: SERVICE_CHOICES[0],
  projectDescription: "",
  currentChallenge: "",
  desiredFeatures: "",
  timeline: TIMELINE_CHOICES[1],
  budget: BUDGET_CHOICES[5],
  privacyConsent: false,
  honeypot: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s\-()]{6,20}$/;

interface ProjectEnquiryFormProps {
  initialService?: string;
  initialBudget?: string;
}

export function ProjectEnquiryForm({
  initialService,
  initialBudget,
}: ProjectEnquiryFormProps) {
  const [form, setForm] = React.useState<FormState>(() => ({
    ...INITIAL_STATE,
    serviceCategory:
      initialService && SERVICE_CHOICES.includes(initialService as (typeof SERVICE_CHOICES)[number])
        ? initialService
        : INITIAL_STATE.serviceCategory,
    budget:
      initialBudget && BUDGET_CHOICES.includes(initialBudget as (typeof BUDGET_CHOICES)[number])
        ? initialBudget
        : INITIAL_STATE.budget,
  }));
  const [sameAsPhone, setSameAsPhone] = React.useState(false);
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>({});
  const [formError, setFormError] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [successData, setSuccessData] = React.useState<{
    referenceId: string;
    serviceCategory: string;
    fullName: string;
    email: string;
  } | null>(null);

  const loadedAtRef = React.useRef<number>(0);
  React.useEffect(() => {
    loadedAtRef.current = Date.now();
  }, []);

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "phone" && sameAsPhone) {
        next.whatsapp = String(value);
      }
      return next;
    });
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  };

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (!PHONE_RE.test(form.phone.trim())) {
      errors.phone = "Please enter a valid phone number (include country code if outside India).";
    }
    if (form.whatsapp.trim() && !PHONE_RE.test(form.whatsapp.trim())) {
      errors.whatsapp = "Please enter a valid WhatsApp number.";
    }
    if (!form.country.trim()) {
      errors.country = "Please enter your country.";
    }
    if (!form.businessName.trim()) {
      errors.businessName = "Please enter your business or project name.";
    }
    if (!form.industry) {
      errors.industry = "Please select your industry.";
    }
    if (!form.serviceCategory) {
      errors.serviceCategory = "Please choose a service category.";
    }
    if (form.projectDescription.trim().length < 12) {
      errors.projectDescription = "Please describe your project (at least 12 characters).";
    }
    if (form.currentChallenge.trim().length < 6) {
      errors.currentChallenge = "Please describe the business challenge you want to solve.";
    }
    if (!form.timeline) {
      errors.timeline = "Please select an expected timeline.";
    }
    if (!form.budget) {
      errors.budget = "Please select a budget range.";
    }
    if (!form.privacyConsent) {
      errors.privacyConsent = "Privacy consent is required to submit your enquiry.";
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);

    const errors = validateClient();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormError("Please review the highlighted fields before submitting.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          formLoadedAt: loadedAtRef.current,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setFormError(data.error || "Unable to submit your enquiry. Please try again.");
        return;
      }

      setSuccessData({
        referenceId: data.referenceId,
        serviceCategory: form.serviceCategory,
        fullName: form.fullName.trim(),
        email: form.email.trim(),
      });
    } catch {
      setFormError(
        "Network error while submitting your enquiry. Please try again or use WhatsApp/Email."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (hasError?: string) =>
    `w-full rounded-xl border bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#111318] placeholder:text-[#9CA3AF] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
      hasError
        ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
        : "border-black/10 focus:border-[#FF6A1A] focus:ring-[#FF6A1A]/20"
    }`;

  if (successData) {
    const waUrl = getWhatsAppUrl(successData.serviceCategory);
    return (
      <div className="rounded-[2rem] border border-black/[0.08] bg-white/90 p-7 sm:p-10 shadow-[0_24px_60px_-28px_rgba(17,19,24,0.16)]">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200">
          <CheckCircle2 className="h-6 w-6" />
        </span>
        <h3 className="mt-5 font-display text-2xl font-bold text-[#111318]">
          Project Enquiry Received
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
          Thank you, <span className="font-semibold text-[#111318]">{successData.fullName}</span>.
          Your enquiry for{" "}
          <span className="font-semibold text-[#FF6A1A]">{successData.serviceCategory}</span>{" "}
          has been logged under reference{" "}
          <code className="rounded bg-[#FAF8F5] px-2 py-0.5 font-mono text-xs font-bold text-[#111318] border border-black/10">
            {successData.referenceId}
          </code>
          . We will respond directly to{" "}
          <span className="font-semibold text-[#111318]">{successData.email}</span>{" "}
          within 24 hours.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {waUrl && (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#FF6A1A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#E85507]"
            >
              <MessageCircle className="h-4 w-4" />
              Follow Up on WhatsApp
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              setSuccessData(null);
              setForm(INITIAL_STATE);
              setSameAsPhone(false);
              loadedAtRef.current = Date.now();
            }}
            className="inline-flex items-center gap-2 rounded-full border border-black/12 bg-white px-5 py-2.5 text-xs font-semibold text-[#111318] hover:border-[#FF6A1A] cursor-pointer"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[2rem] border border-black/[0.08] bg-white/90 p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_-28px_rgba(17,19,24,0.16)] space-y-8"
    >
      {/* Hidden Honeypot Anti-Spam Field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company-fax">Leave this field empty</label>
        <input
          id="company-fax"
          name="companyFax"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.honeypot}
          onChange={(e) => updateField("honeypot", e.target.value)}
        />
      </div>

      {formError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{formError}</span>
        </div>
      )}

      {/* SECTION 1 — PERSONAL DETAILS */}
      <div>
        <div className="mb-4 flex items-center gap-2.5 border-b border-black/[0.07] pb-3">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#FF6A1A]">
            <UserRound className="h-4 w-4" />
          </span>
          <h3 className="font-display text-base font-bold text-[#111318]">
            01. Personal Details
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="eq-name" className="mb-1.5 block text-xs font-semibold text-[#111318]">
              Full Name <span className="text-[#FF6A1A]">*</span>
            </label>
            <input
              id="eq-name"
              type="text"
              required
              value={form.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
              placeholder="Your full name"
              className={inputClass(fieldErrors.fullName)}
            />
            {fieldErrors.fullName && (
              <p className="mt-1 text-[0.6875rem] text-red-600">{fieldErrors.fullName}</p>
            )}
          </div>

          <div>
            <label htmlFor="eq-email" className="mb-1.5 block text-xs font-semibold text-[#111318]">
              Email Address <span className="text-[#FF6A1A]">*</span>
            </label>
            <input
              id="eq-email"
              type="email"
              required
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="you@business.com"
              className={inputClass(fieldErrors.email)}
            />
            {fieldErrors.email && (
              <p className="mt-1 text-[0.6875rem] text-red-600">{fieldErrors.email}</p>
            )}
          </div>

          <div>
            <label htmlFor="eq-phone" className="mb-1.5 block text-xs font-semibold text-[#111318]">
              Phone Number <span className="text-[#FF6A1A]">*</span>
            </label>
            <input
              id="eq-phone"
              type="tel"
              required
              value={form.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              placeholder="+91 98765 43210"
              className={inputClass(fieldErrors.phone)}
            />
            {fieldErrors.phone && (
              <p className="mt-1 text-[0.6875rem] text-red-600">{fieldErrors.phone}</p>
            )}
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="eq-whatsapp" className="block text-xs font-semibold text-[#111318]">
                WhatsApp Number
              </label>
              <label className="inline-flex items-center gap-1.5 text-[0.6875rem] text-[#6B7280] cursor-pointer">
                <input
                  type="checkbox"
                  checked={sameAsPhone}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setSameAsPhone(checked);
                    if (checked) updateField("whatsapp", form.phone);
                  }}
                  className="accent-[#FF6A1A]"
                />
                Same as phone
              </label>
            </div>
            <input
              id="eq-whatsapp"
              type="tel"
              value={form.whatsapp}
              onChange={(e) => updateField("whatsapp", e.target.value)}
              placeholder="+91 98765 43210"
              className={inputClass(fieldErrors.whatsapp)}
            />
            {fieldErrors.whatsapp && (
              <p className="mt-1 text-[0.6875rem] text-red-600">{fieldErrors.whatsapp}</p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="eq-country" className="mb-1.5 block text-xs font-semibold text-[#111318]">
              Country <span className="text-[#FF6A1A]">*</span>
            </label>
            <input
              id="eq-country"
              type="text"
              required
              value={form.country}
              onChange={(e) => updateField("country", e.target.value)}
              placeholder="India, United States, UAE, UK..."
              className={inputClass(fieldErrors.country)}
            />
            {fieldErrors.country && (
              <p className="mt-1 text-[0.6875rem] text-red-600">{fieldErrors.country}</p>
            )}
          </div>
        </div>
      </div>

      {/* SECTION 2 — BUSINESS INFORMATION */}
      <div>
        <div className="mb-4 flex items-center gap-2.5 border-b border-black/[0.07] pb-3">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#FF6A1A]">
            <Building2 className="h-4 w-4" />
          </span>
          <h3 className="font-display text-base font-bold text-[#111318]">
            02. Business Information
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="eq-biz" className="mb-1.5 block text-xs font-semibold text-[#111318]">
              Business Name <span className="text-[#FF6A1A]">*</span>
            </label>
            <input
              id="eq-biz"
              type="text"
              required
              value={form.businessName}
              onChange={(e) => updateField("businessName", e.target.value)}
              placeholder="Company, clinic, or startup name"
              className={inputClass(fieldErrors.businessName)}
            />
            {fieldErrors.businessName && (
              <p className="mt-1 text-[0.6875rem] text-red-600">{fieldErrors.businessName}</p>
            )}
          </div>

          <div>
            <label htmlFor="eq-industry" className="mb-1.5 block text-xs font-semibold text-[#111318]">
              Industry <span className="text-[#FF6A1A]">*</span>
            </label>
            <select
              id="eq-industry"
              required
              value={form.industry}
              onChange={(e) => updateField("industry", e.target.value)}
              className={inputClass(fieldErrors.industry)}
            >
              <option value="">Select industry...</option>
              {INDUSTRY_CHOICES.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>
            {fieldErrors.industry && (
              <p className="mt-1 text-[0.6875rem] text-red-600">{fieldErrors.industry}</p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="eq-website" className="mb-1.5 block text-xs font-semibold text-[#111318]">
              Business Website <span className="font-normal text-[#6B7280]">(optional)</span>
            </label>
            <input
              id="eq-website"
              type="url"
              value={form.website}
              onChange={(e) => updateField("website", e.target.value)}
              placeholder="https://yourbusiness.com"
              className={inputClass()}
            />
          </div>
        </div>
      </div>

      {/* SECTION 3 — PROJECT REQUIREMENTS */}
      <div>
        <div className="mb-4 flex items-center gap-2.5 border-b border-black/[0.07] pb-3">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFF3EB] text-[#FF6A1A]">
            <Layers className="h-4 w-4" />
          </span>
          <h3 className="font-display text-base font-bold text-[#111318]">
            03. Project Requirements
          </h3>
        </div>

        <div className="space-y-4">
          {/* Service Category Pills */}
          <div>
            <label className="mb-2 block text-xs font-semibold text-[#111318]">
              Service Category <span className="text-[#FF6A1A]">*</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {SERVICE_CHOICES.map((choice) => {
                const active = form.serviceCategory === choice;
                return (
                  <button
                    key={choice}
                    type="button"
                    onClick={() => updateField("serviceCategory", choice)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-[#FF6A1A] text-white shadow-sm"
                        : "border border-black/10 bg-[#FAF8F5] text-[#4B5563] hover:border-[#FF6A1A] hover:text-[#111318]"
                    }`}
                  >
                    {choice}
                  </button>
                );
              })}
            </div>
            {fieldErrors.serviceCategory && (
              <p className="mt-1 text-[0.6875rem] text-red-600">{fieldErrors.serviceCategory}</p>
            )}
          </div>

          <div>
            <label htmlFor="eq-desc" className="mb-1.5 block text-xs font-semibold text-[#111318]">
              Project Description <span className="text-[#FF6A1A]">*</span>
            </label>
            <textarea
              id="eq-desc"
              rows={3}
              required
              value={form.projectDescription}
              onChange={(e) => updateField("projectDescription", e.target.value)}
              placeholder="What would you like to build or automate?"
              className={inputClass(fieldErrors.projectDescription)}
            />
            {fieldErrors.projectDescription && (
              <p className="mt-1 text-[0.6875rem] text-red-600">
                {fieldErrors.projectDescription}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="eq-challenge" className="mb-1.5 block text-xs font-semibold text-[#111318]">
                Current Business Challenge <span className="text-[#FF6A1A]">*</span>
              </label>
              <textarea
                id="eq-challenge"
                rows={3}
                required
                value={form.currentChallenge}
                onChange={(e) => updateField("currentChallenge", e.target.value)}
                placeholder="What bottleneck or pain point are you facing today?"
                className={inputClass(fieldErrors.currentChallenge)}
              />
              {fieldErrors.currentChallenge && (
                <p className="mt-1 text-[0.6875rem] text-red-600">
                  {fieldErrors.currentChallenge}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="eq-features" className="mb-1.5 block text-xs font-semibold text-[#111318]">
                Desired Features
              </label>
              <textarea
                id="eq-features"
                rows={3}
                value={form.desiredFeatures}
                onChange={(e) => updateField("desiredFeatures", e.target.value)}
                placeholder="Key integrations, dashboards, WhatsApp alerts, GST invoices..."
                className={inputClass()}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="eq-timeline" className="mb-1.5 block text-xs font-semibold text-[#111318]">
                Expected Project Timeline <span className="text-[#FF6A1A]">*</span>
              </label>
              <select
                id="eq-timeline"
                required
                value={form.timeline}
                onChange={(e) => updateField("timeline", e.target.value)}
                className={inputClass(fieldErrors.timeline)}
              >
                {TIMELINE_CHOICES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="eq-budget" className="mb-1.5 block text-xs font-semibold text-[#111318]">
                Project Budget <span className="text-[#FF6A1A]">*</span>
              </label>
              <select
                id="eq-budget"
                required
                value={form.budget}
                onChange={(e) => updateField("budget", e.target.value)}
                className={inputClass(fieldErrors.budget)}
              >
                {BUDGET_CHOICES.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* PRIVACY CONSENT & SUBMIT */}
      <div className="border-t border-black/[0.07] pt-6 space-y-5">
        <div>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={form.privacyConsent}
              onChange={(e) => updateField("privacyConsent", e.target.checked)}
              className="mt-1 h-4 w-4 rounded accent-[#FF6A1A]"
            />
            <span className="text-xs leading-relaxed text-[#4B5563]">
              I consent to CodeSwift using the details submitted above solely to
              review my enquiry and contact me regarding my project. Your
              information is never sold or shared with third parties.
            </span>
          </label>
          {fieldErrors.privacyConsent && (
            <p className="mt-1.5 text-[0.6875rem] text-red-600">
              {fieldErrors.privacyConsent}
            </p>
          )}
        </div>

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="inline-flex items-center gap-2 text-xs text-[#6B7280]">
            <ShieldCheck className="h-4 w-4 text-[#FF6A1A]" />
            <span>Spam-protected · Direct reply within 24h</span>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#FF6A1A] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(255,106,26,0.65)] transition-all hover:bg-[#E85507] disabled:opacity-65 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting Enquiry...
              </>
            ) : (
              <>
                Submit Project Enquiry
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
