/**
 * Configurable Consultant Profile for CodeSwift.
 * Update these fields with your verified personal details, photo path (e.g. "/images/founder.jpg"),
 * education, certifications, and social links. Leave optional arrays empty to hide unverified items.
 */

export interface EducationEntry {
  degree: string;
  institution: string;
  period?: string;
}

export interface CertificationEntry {
  title: string;
  issuer: string;
  year?: string;
}

export interface ConsultantProfileConfig {
  fullName: string;
  role: string;
  location?: string;
  photoUrl?: string;
  photoAlt?: string;
  biography: string;
  directCommunicationStatement: string;
  technicalSkills: {
    category: string;
    items: string[];
  }[];
  education: EducationEntry[];
  certifications: CertificationEntry[];
  githubUrl?: string;
  linkedinUrl?: string;
}

import { CONTACT_CONFIG } from "./contact-config";

export const CONSULTANT_PROFILE: ConsultantProfileConfig = {
  fullName: "Obeth Geoff",
  role: "Founder & Independent Technology Consultant",
  location: "CodeSwift – Technology & Intelligence",
  photoUrl: "", // Add a path like "/images/founder.jpg" in public/images/ when ready
  photoAlt: "Obeth Geoff — Founder & Independent Technology Consultant at CodeSwift",
  biography:
    "Obeth Geoff founded CodeSwift as an independent technology consultancy focused on AI, intelligent automation, software engineering, and practical business systems. Every engagement is led directly from architecture through production delivery.",
  directCommunicationStatement:
    "When you work with CodeSwift, you communicate directly with Obeth Geoff—the independent consultant who designs, architects, and engineers your solution.",
  technicalSkills: [
    {
      category: "AI & Automation",
      items: ["LLM Workflows", "AI Agents", "Voice & WhatsApp Automation", "API Integrations"],
    },
    {
      category: "Web & Application Engineering",
      items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    },
    {
      category: "Machine Learning & Data",
      items: ["Python", "Predictive Analytics", "Anomaly Detection", "Data Visualization"],
    },
    {
      category: "Business & Domain Systems",
      items: ["GST Billing & Finance", "Clinic Workflows", "Custom CRM / ERP", "Admin Dashboards"],
    },
  ],
  // Populate with verified degrees/institutions when ready — intentionally left empty to avoid fabricated credentials
  education: [],
  // Populate with verified certifications when ready — intentionally left empty to avoid fabricated credentials
  certifications: [],
  githubUrl: "https://github.com/obethgeoff10c-ops",
  linkedinUrl: CONTACT_CONFIG.linkedinUrl || undefined,
};
