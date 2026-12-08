import { cn } from "@/lib/utils";

interface SpatialPrismFallbackProps {
  className?: string;
  label?: string;
}

export function SpatialPrismFallback({
  className,
  label = "Lightweight Spatial Fallback",
}: SpatialPrismFallbackProps) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden select-none",
        className
      )}
      role="img"
      aria-label="CodeSwift procedural glass prism and metallic orbital geometry"
    >
      {/* Atmospheric Core Glow */}
      <div
        aria-hidden="true"
        className="absolute h-64 w-64 rounded-full blur-[70px]"
        style={{
          background:
            "radial-gradient(circle, rgba(59,130,246,0.42) 0%, rgba(139,92,246,0.28) 48%, transparent 74%)",
        }}
      />

      {/* Outer Metallic Orbital Ring */}
      <div
        aria-hidden="true"
        className="absolute h-72 w-72 sm:h-80 sm:w-80 rounded-full border border-white/12 shadow-[inset_0_0_24px_rgba(59,130,246,0.14)]"
        style={{
          transform: "rotateX(68deg) rotateZ(-22deg)",
        }}
      />

      {/* Inner Violet Orbital Ring */}
      <div
        aria-hidden="true"
        className="absolute h-56 w-56 sm:h-64 sm:w-64 rounded-full border border-violet-400/25 shadow-[0_0_28px_rgba(139,92,246,0.22)]"
        style={{
          transform: "rotateX(64deg) rotateZ(34deg)",
        }}
      />

      {/* Liquid-Glass Faceted Prism Core */}
      <div
        className="relative flex h-40 w-40 sm:h-44 sm:w-44 items-center justify-center rounded-[2.25rem] border border-white/25 bg-gradient-to-br from-white/18 via-blue-500/15 to-violet-600/20 backdrop-blur-2xl shadow-[0_28px_70px_-18px_rgba(0,0,0,0.9),0_0_48px_-12px_rgba(59,130,246,0.45),inset_0_1px_1px_rgba(255,255,255,0.45)]"
        style={{
          transform: "rotate(12deg)",
          animation: "cs-float-slow 7s ease-in-out infinite",
        }}
      >
        <div className="h-24 w-24 rounded-3xl border border-blue-300/35 bg-gradient-to-tr from-blue-600/45 via-indigo-500/25 to-violet-400/40 shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)]" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-2 h-6 rounded-full bg-gradient-to-b from-white/30 to-transparent blur-[2px]"
        />
      </div>

      {/* Subtle status pill */}
      <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-black/45 px-3 py-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-slate-400 backdrop-blur-md">
        {label}
      </span>
    </div>
  );
}
