import { cn } from "@/lib/utils";

interface IntersectionFallbackProps {
  className?: string;
}

export function IntersectionFallback({ className }: IntersectionFallbackProps) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden select-none",
        className
      )}
      role="img"
      aria-label="3D intersection of Business, Software, and Intelligence"
    >
      <div
        aria-hidden="true"
        className="absolute h-60 w-60 rounded-full blur-[70px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,106,26,0.34) 0%, rgba(255,180,128,0.2) 55%, transparent 75%)",
        }}
      />

      <svg
        viewBox="0 0 320 320"
        fill="none"
        className="relative h-[86%] w-[86%] max-h-[300px] max-w-[300px]"
        aria-hidden="true"
      >
        {/* 3 interlocking ellipses representing Business, Software, Intelligence */}
        <ellipse
          cx="160"
          cy="160"
          rx="116"
          ry="48"
          transform="rotate(-28 160 160)"
          stroke="#111318"
          strokeOpacity="0.55"
          strokeWidth="2"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="116"
          ry="48"
          transform="rotate(28 160 160)"
          stroke="#FF6A1A"
          strokeWidth="2.4"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="116"
          ry="48"
          transform="rotate(90 160 160)"
          stroke="#FF853D"
          strokeOpacity="0.45"
          strokeWidth="1.6"
        />

        {/* Central Glass-Charcoal Core */}
        <circle
          cx="160"
          cy="160"
          r="42"
          fill="rgba(255,255,255,0.85)"
          stroke="rgba(255,106,26,0.55)"
          strokeWidth="1.5"
        />
        <polygon
          points="160,132 184,160 160,188 136,160"
          fill="#FF6A1A"
          fillOpacity="0.88"
        />

        {/* 3 Orbital Pillar Nodes */}
        <circle cx="64" cy="112" r="7" fill="#111318" />
        <circle cx="256" cy="112" r="7" fill="#FF6A1A" />
        <circle cx="160" cy="274" r="7" fill="#FF853D" />
      </svg>

      {/* Subtle triad pill labels */}
      <div className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-black/[0.08] bg-white/85 px-3.5 py-1.5 text-[0.6875rem] font-semibold text-[#111318] shadow-sm backdrop-blur-md">
        <span>Business</span>
        <span className="text-[#FF6A1A]">×</span>
        <span>Software</span>
        <span className="text-[#FF6A1A]">×</span>
        <span className="text-[#FF6A1A]">Intelligence</span>
      </div>
    </div>
  );
}
