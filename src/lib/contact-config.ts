/**
 * Configurable Client Communication Settings for CodeSwift.
 * Set these in codeswift/.env.local (see .env.example).
 * Never hardcode or invent phone numbers or booking URLs.
 */

export const CONTACT_CONFIG = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@codeswift.tech",
  /**
   * Digits only with country code, e.g. "919876543210".
   * Configured via NEXT_PUBLIC_WHATSAPP_NUMBER (or WHATSAPP_NUMBER).
   */
  whatsappNumber: (
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ||
    process.env.WHATSAPP_NUMBER ||
    ""
  ).replace(/[^\d]/g, ""),
  /**
   * Optional Calendly (or Cal.com) booking URL, e.g. "https://calendly.com/codeswift/discovery"
   */
  calendlyUrl: (process.env.NEXT_PUBLIC_CALENDLY_URL || "").trim(),
  /**
   * Optional Founder LinkedIn profile URL, e.g. "https://www.linkedin.com/in/obeth-geoff"
   */
  linkedinUrl: (process.env.NEXT_PUBLIC_LINKEDIN_URL || "").trim(),
} as const;

export const SERVICE_CHOICES = [
  "AI automation",
  "Website development",
  "Machine learning",
  "Data science",
  "Billing systems",
  "Clinic management",
  "Custom software",
  "Other",
] as const;

export const BUDGET_CHOICES = [
  "Below ₹5,000",
  "₹5,000–₹15,000",
  "₹15,000–₹30,000",
  "₹30,000–₹50,000",
  "₹50,000 and above",
  "Need consultation",
] as const;

export const TIMELINE_CHOICES = [
  "Urgent (2–3 weeks)",
  "Standard (1–2 months)",
  "Flexible (2–3+ months)",
  "Exploring / Need guidance",
] as const;

export const INDUSTRY_CHOICES = [
  "Healthcare & Clinics",
  "Retail & Commerce",
  "Startup / SaaS",
  "Professional Services",
  "Small & Medium Business (SME)",
  "Corporate Enterprise",
  "Education / Other",
] as const;

export function buildWhatsAppGreeting(serviceName?: string): string {
  if (serviceName && serviceName.trim()) {
    return `Hello CodeSwift! I visited your website regarding ${serviceName.trim()} and would like to discuss a technology solution for my business. Could you please assist me?`;
  }
  return "Hello CodeSwift! I visited your website and would like to discuss a technology solution for my business. Could you please assist me?";
}

export function getWhatsAppUrl(serviceName?: string): string | null {
  if (!CONTACT_CONFIG.whatsappNumber) return null;
  const text = encodeURIComponent(buildWhatsAppGreeting(serviceName));
  return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${text}`;
}

export function getMailtoUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const qs = params.toString();
  return `mailto:${CONTACT_CONFIG.email}${qs ? `?${qs}` : ""}`;
}
