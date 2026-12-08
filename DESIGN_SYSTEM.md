# CodeSwift — Brand Foundation & Premium 3D Design System

**Brand:** CodeSwift  
**Descriptor:** Technology & Intelligence  
**Tagline:** Building Smarter. Moving Faster.  
**Identity:** Independent Technology Consultant  
**Audience:** Startups, clinics, retail businesses, SMEs, enterprises, and entrepreneurs.

---

## 1. Aesthetic Direction

CodeSwift fuses **Apple-inspired liquid glass**, **Swiss typographic precision**, and **procedural 3D spatial depth** on a deep obsidian and graphite canvas illuminated by electric blue and violet rim lighting.

| Dimension | Specification |
| --- | --- |
| **Canvas** | Obsidian (`#05060A`), Void (`#080A10`), Graphite (`#0D1018`), Elevated Graphite (`#141824`) |
| **Accents** | Electric Blue (`#3B82F6` / `#60A5FA`), Violet (`#8B5CF6` / `#A78BFA`), Prism Cyan (`#38BDF8`) |
| **Ink Hierarchy** | Primary (`#F8FAFC`), Secondary (`#A1A9BE`), Muted (`#64708B`), Subtle (`#424B63`) |
| **Typography** | `Space Grotesk` (Display), `Geist` (UI/Body), `Geist Mono` (Swiss grid indices & metadata) |
| **Grid & Rhythm** | `max-w-7xl` (1280px) Swiss container, 64px architectural micro-grid, generous vertical breathing room (`py-20 sm:py-28 lg:py-32`) |

---

## 2. Token Architecture

Design tokens are defined in two synchronized layers:

1. **CSS Custom Properties & Tailwind v4 `@theme inline`** — `src/app/globals.css`
2. **Typed TypeScript Token Registry** — `src/lib/tokens.ts` (`colorTokens`, `glassTokens`, `typographyTokens`, `motionTokens`, `spacingTokens`)
3. **Brand Constants** — `src/lib/brand.ts` (`BRAND`)

### Liquid Glass Recipes (`src/app/globals.css`)
- `.liquid-glass` — Base translucent surface (`blur(22px) saturate(160%)`, 1px hairline border, top specular inset rim).
- `.liquid-glass-elevated` — Foreground frosted glass (`blur(28px) saturate(180%)`, deeper obsidian backing, crisp top highlight).
- `.liquid-glass-prism` — Signature electric-blue-to-violet chromatic glass wash for hero callouts and featured containers.

---

## 3. Reusable Component Inventory

All components are exported from `src/components/index.ts`:

| Component | File | Purpose |
| --- | --- | --- |
| `BrandMark` | `src/components/brand/brand-mark.tsx` | Specular liquid-glass CodeSwift S-ribbon SVG monogram + wordmark/descriptor. |
| `GlassCard` | `src/components/ui/glass-card.tsx` | Liquid glass surface (`default`, `elevated`, `interactive`, `prism`) with top specular rim and mouse-tracked radial refraction. |
| `GlassButton` | `src/components/ui/glass-button.tsx` | CVA + Radix `Slot` (`asChild`) button with `primary`, `glass`, `outline`, `ghost` variants and hover specular sweep. |
| `GlassNavbar` | `src/components/layout/glass-navbar.tsx` | Scroll-reactive floating liquid-glass pill navigation bar with desktop links, magnetic CTA, and Framer Motion mobile drawer. |
| `GlassSection` | `src/components/ui/glass-section.tsx` | Swiss-grid section wrapper with numbered index badge, mono eyebrow, hairline divider, and `scroll-mt-24`. |
| `AnimatedHeading` | `src/components/ui/animated-heading.tsx` | Kinetic display heading (`h1`/`h2`/`h3`) with optional `.text-gradient-prism` highlight phrase and reduced-motion guard. |
| `FloatingObject` | `src/components/motion/floating-object.tsx` | GPU-composited ambient levitation wrapper (`amplitude`, `duration`, `delay`, `rotate`). |
| `GradientBackground` | `src/components/visuals/gradient-background.tsx` | Deep obsidian canvas with electric blue/violet atmospheric radial lighting and masked Swiss architectural grid. |
| `SectionReveal` | `src/components/motion/section-reveal.tsx` | Viewport-triggered smooth depth transition (`opacity`, `y`, subtle `scale`) with `once: true`. |
| `MagneticButton` | `src/components/motion/magnetic-button.tsx` | Spring-driven pointer attraction wrapper (automatically disabled on coarse/touch pointers and reduced motion). |
| `CustomCursor` | `src/components/motion/custom-cursor.tsx` | Optional desktop-only (`(hover: hover) and (pointer: fine)`) spring-tracked translucent ring + micro dot that expands on interactive elements. |
| `Badge` | `src/components/ui/badge.tsx` | shadcn/ui-style pill badge (`glass`, `blue`, `violet`, `outline`) for Swiss metadata tags. |

---

## 4. Procedural 3D Spatial Engine & Performance Budget

Located in `src/components/three/`:

- `spatial-prism-stage.tsx`: Adaptive wrapper using `next/dynamic(..., { ssr: false })`. Automatically switches between WebGL and fallback based on viewport width (`>= 768px`), `prefers-reduced-motion`, and WebGL availability.
- `spatial-prism-webgl.tsx`: Pure procedural Three.js scene (zero external GLB models or HDRI network fetches):
  - `RoomEnvironment` + `PMREMGenerator` for studio glass/metal reflections.
  - Low-poly `IcosahedronGeometry(1.18, 1)` physical glass core (`transmission: 0.9`, `ior: 1.46`, `clearcoat: 1`, `iridescence: 0.48`).
  - Inner `OctahedronGeometry` nucleus, dual brushed metallic `TorusGeometry` orbital rings, and 6 shared-geometry orbiting shards.
  - **Performance guards:** DPR capped at `1.75`, `IntersectionObserver` pauses `requestAnimationFrame` when off-screen, full geometry/material/renderer `dispose()` on unmount.
- `spatial-prism-fallback.tsx`: Pure CSS/SVG frosted prism and orbital rings fallback rendered instantly during lazy-load, on mobile viewports, or when reduced motion is enabled.

---

## 5. Accessibility & Motion Safety

- Global `@media (prefers-reduced-motion: reduce)` rule in `src/app/globals.css`.
- Every Framer Motion component (`AnimatedHeading`, `FloatingObject`, `SectionReveal`, `MagneticButton`, `CustomCursor`, `GlassNavbar`) checks `useReducedMotion()`.
- `MagneticButton` and `CustomCursor` additionally check `(hover: hover) and (pointer: fine)` so touch devices incur zero listener or layout overhead.
- Accessible focus rings (`focus-visible:ring-2 focus-visible:ring-blue-400/70`) and semantic landmarks throughout.
