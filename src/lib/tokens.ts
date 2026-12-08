/**
 * CodeSwift Design Token System
 * Premium Orange, Black, Warm Ivory, White & Champagne Palette.
 */

export const colorTokens = {
  canvas: {
    ivory: "#FAF7F2",
    white: "#FFFFFF",
    champagne: "#F5E9DC",
    softPeach: "#FFF2E6",
    obsidian: "#0B0D12",
    charcoal: "#14161D",
  },
  accent: {
    orange: "#FF6A1A",
    orangeBright: "#FF8A3D",
    orangeDeep: "#E55308",
    amberGlow: "#FFB380",
    champagneGold: "#E8C9A9",
  },
  ink: {
    primary: "#111318",
    secondary: "#4B5563",
    muted: "#6B7280",
    onDark: "#F8FAFC",
  },
  semantic: {
    success: "#059669",
    warning: "#D97706",
    danger: "#DC2626",
  },
} as const;

export const glassTokens = {
  surface: {
    subtle: "rgba(255, 255, 255, 0.65)",
    base: "rgba(255, 255, 255, 0.82)",
    elevated: "rgba(255, 255, 255, 0.94)",
    champagne: "rgba(255, 242, 230, 0.85)",
    darkGlass: "rgba(11, 13, 18, 0.82)",
  },
  border: {
    hairline: "rgba(17, 19, 24, 0.08)",
    specular: "rgba(255, 255, 255, 0.95)",
    active: "rgba(255, 106, 26, 0.38)",
  },
  blur: {
    sm: "12px",
    md: "20px",
    lg: "28px",
  },
  shadow: {
    card: "0 20px 50px -24px rgba(17, 19, 24, 0.14), inset 0 1px 0 0 rgba(255, 255, 255, 0.95)",
    elevated:
      "0 30px 70px -24px rgba(17, 19, 24, 0.18), 0 0 0 1px rgba(17, 19, 24, 0.05), inset 0 1px 0 0 rgba(255, 255, 255, 1)",
    glowOrange: "0 18px 42px -12px rgba(255, 106, 26, 0.42)",
  },
} as const;

export const typographyTokens = {
  families: {
    display: "var(--font-space-grotesk), var(--font-geist-sans), system-ui, sans-serif",
    sans: "var(--font-geist-sans), system-ui, sans-serif",
    mono: "var(--font-geist-mono), ui-monospace, SFMono-Regular, monospace",
  },
  scale: [
    {
      token: "display-xl",
      label: "Display XL",
      size: "clamp(2.75rem, 6vw, 5.25rem)",
      lineHeight: "0.98",
      tracking: "-0.04em",
      weight: 700,
      usage: "Hero headlines & flagship statements",
    },
    {
      token: "display-lg",
      label: "Display LG",
      size: "clamp(2rem, 4vw, 3.5rem)",
      lineHeight: "1.06",
      tracking: "-0.03em",
      weight: 700,
      usage: "Section headlines & editorial anchors",
    },
    {
      token: "heading-md",
      label: "Heading MD",
      size: "clamp(1.25rem, 2vw, 1.65rem)",
      lineHeight: "1.2",
      tracking: "-0.02em",
      weight: 600,
      usage: "Card titles & feature callouts",
    },
    {
      token: "body-lg",
      label: "Body LG",
      size: "1.125rem",
      lineHeight: "1.65",
      tracking: "-0.005em",
      weight: 400,
      usage: "Lead paragraphs & executive summaries",
    },
    {
      token: "body-md",
      label: "Body MD",
      size: "0.9375rem",
      lineHeight: "1.65",
      tracking: "0em",
      weight: 400,
      usage: "Standard UI copy & documentation",
    },
    {
      token: "mono-eyebrow",
      label: "Mono Eyebrow",
      size: "0.75rem",
      lineHeight: "1.4",
      tracking: "0.14em",
      weight: 600,
      usage: "Editorial indices, metadata & tags",
    },
  ],
} as const;

export const motionTokens = {
  easing: {
    fluid: [0.22, 1, 0.36, 1] as const,
    crisp: [0.16, 1, 0.3, 1] as const,
    ambient: [0.45, 0, 0.55, 1] as const,
  },
  duration: {
    micro: 0.18,
    fast: 0.32,
    base: 0.6,
    cinematic: 0.9,
  },
  spring: {
    magnetic: { stiffness: 260, damping: 22, mass: 0.5 },
    cursor: { stiffness: 420, damping: 32, mass: 0.35 },
    glass: { stiffness: 300, damping: 28, mass: 0.6 },
  },
} as const;

export const spacingTokens = {
  sectionY: "clamp(4.5rem, 8vw, 7.5rem)",
  containerMax: "80rem",
  radius: {
    sm: "0.75rem",
    md: "1.25rem",
    lg: "1.75rem",
    xl: "2.25rem",
    pill: "9999px",
  },
} as const;

export type AccentTone = "orange" | "champagne" | "neutral" | "blue" | "violet";
