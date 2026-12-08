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

export const CONSULTANT_PROFILE: ConsultantProfileConfig = {
  fullName: "Independent Principal Consultant",
  role: "Founder & Technology Consultant · CodeSwift",
  location: "Working with businesses globally",
  photoUrl: "", // Add a path like "/consultant.jpg" in public/ when ready
  photoAlt: "CodeSwift Independent Technology Consultant",
  biography:
    "CodeSwift is operated as an independent technology consultancy dedicated to building practical, high-craft digital systems. Every engagement combines hands-on software engineering, applied AI and machine learning, and direct understanding of day-to-day business operations.",
  directCommunicationStatement:
    "When you work with CodeSwift, you communicate directly with the independent consultant who designs, architects, and engineers your solution—never through account managers or outsourced handoffs.",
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
  githubUrl: "https://github.com",
  linkedinUrl: "https://linkedin.com",
};
