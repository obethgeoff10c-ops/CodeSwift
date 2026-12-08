export const BRAND = {
  name: "CodeSwift",
  descriptor: "Technology & Intelligence",
  tagline: "Building Smarter. Moving Faster.",
  identity: "Independent Technology Consultant",
  domain: "codeswift.tech",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@codeswift.tech",
  whatsappHref: "/contact#whatsapp",
  audiences: [
    "Startups",
    "Clinics & Healthcare",
    "Retail Businesses",
    "SMEs",
    "Enterprises",
    "Entrepreneurs",
  ],
  navLinks: [
    { label: "About", href: "/#about" },
    { label: "Services", href: "/services" },
    { label: "Capabilities", href: "/#capabilities" },
    { label: "Solutions", href: "/#solutions" },
    { label: "Portfolio", href: "/#portfolio" },
    { label: "Process", href: "/#process" },
    { label: "FAQ", href: "/#faq" },
  ],
  capabilities: [
    {
      index: "01",
      title: "AI & Automation",
      summary:
        "Autonomous workflows, intelligent agents, and decision systems engineered for measurable operational speed.",
      tag: "Intelligence",
    },
    {
      index: "02",
      title: "Web & Spatial Platforms",
      summary:
        "High-craft Next.js applications, interactive 3D interfaces, and conversion-engineered digital flagships.",
      tag: "Engineering",
    },
    {
      index: "03",
      title: "Clinic & Retail Systems",
      summary:
        "Bespoke patient management, GST billing, inventory intelligence, and frictionless operational tooling.",
      tag: "Vertical Systems",
    },
    {
      index: "04",
      title: "Data Science & Business Software",
      summary:
        "Predictive analytics, custom CRM/ERP architecture, and scalable cloud backends built for long-term clarity.",
      tag: "Architecture",
    },
  ],
} as const;
