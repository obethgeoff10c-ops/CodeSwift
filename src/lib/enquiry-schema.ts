import { z } from "zod";
import { BUDGET_CHOICES, SERVICE_CHOICES } from "./contact-config";

export const ENQUIRY_STATUSES = [
  "New",
  "Contacted",
  "Meeting Scheduled",
  "Proposal Sent",
  "In Progress",
  "Completed",
  "Rejected",
] as const;

export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export interface EnquiryRecord {
  id: string;
  full_name: string;
  business_name: string;
  email: string;
  phone: string;
  whatsapp: string | null;
  country: string | null;
  industry: string;
  website: string | null;
  service_category: string;
  budget: string;
  project_timeline: string;
  project_description: string;
  current_challenge: string | null;
  desired_features: string | null;
  status: EnquiryStatus;
  notes: string;
  created_at: string;
  updated_at: string;
}

const phoneSchema = z
  .string()
  .trim()
  .regex(/^[+\d][\d\s\-()]{6,20}$/, "Please enter a valid phone number.");

export const enquirySubmitSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  phone: phoneSchema,
  whatsapp: z
    .string()
    .trim()
    .optional()
    .refine(
      (val) => !val || /^[+\d][\d\s\-()]{6,20}$/.test(val),
      "Please enter a valid WhatsApp number."
    ),
  country: z.string().trim().min(2, "Please enter your country.").max(80),
  businessName: z
    .string()
    .trim()
    .min(1, "Please enter your business or project name.")
    .max(140),
  industry: z.string().trim().min(2, "Please select your industry.").max(100),
  website: z
    .string()
    .trim()
    .max(250)
    .optional()
    .refine(
      (val) => !val || /^https?:\/\/.+/i.test(val),
      "Please include http:// or https:// for your website URL."
    ),
  serviceCategory: z.enum(SERVICE_CHOICES, {
    message: "Please select a valid service category.",
  }),
  projectDescription: z
    .string()
    .trim()
    .min(12, "Please describe your project (at least 12 characters).")
    .max(4000),
  currentChallenge: z
    .string()
    .trim()
    .min(6, "Please share your current business challenge.")
    .max(2000),
  desiredFeatures: z.string().trim().max(2000).optional(),
  timeline: z.string().trim().min(2, "Please select an expected timeline.").max(100),
  budget: z.enum(BUDGET_CHOICES, {
    message: "Please select a valid budget range.",
  }),
  privacyConsent: z.literal(true, {
    message: "Please agree to the privacy consent before submitting.",
  }),
  honeypot: z.string().optional(),
  formLoadedAt: z.number().optional(),
});

export const enquiryUpdateSchema = z.object({
  status: z.enum(ENQUIRY_STATUSES).optional(),
  notes: z.string().max(4000).optional(),
});

export const adminLoginSchema = z.object({
  email: z.string().trim().email("Please enter a valid admin email."),
  password: z.string().min(1, "Please enter your password."),
});
