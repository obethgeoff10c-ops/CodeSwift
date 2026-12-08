import { cn } from "@/lib/utils";

interface HeroIntelligenceFallbackProps {
  className?: string;
}

export function HeroIntelligenceFallback({
  className,
}: HeroIntelligenceFallbackProps) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden select-none",
        className
      )}
      role="img"
      aria-label="CodeSwift intelligent glass sphere and interconnected neural nodes"
    >
      {/* Dynamic radial aura */}
      <div
        aria-hidden="true"
        className="absolute h-72 w-72 rounded-full blur-[80px]"
        style={{
          background:
            "radial-gradient(circle, rgba(59,130,246,0.42) 0%, rgba(139,92,246,0.3) 50%, transparent 74%)",
        }}
      />

      {/* Orbital Data Streams SVG */}
      <svg
        viewBox="0 0 420 420"
        fill="none"
        className="relative h-[88%] w-[88%] max-h-[380px] max-w-[380px]"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="cs-hero-sphere" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
            <stop offset="35%" stopColor="#60A5FA" stopOpacity="0.18" />
            <stop offset="72%" stopColor="#7C3AED" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#05060A" stopOpacity="0.55" />
          </radialGradient>
          <linearGradient id="cs-ring-blue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {/* Outer metallic orbital ellipses */}
        <ellipse
          cx="210"
          cy="210"
          rx="168"
          ry="66"
          transform="rotate(-24 210 210)"
          stroke="url(#cs-ring-blue)"
          strokeWidth="1.4"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="154"
          ry="58"
          transform="rotate(32 210 210)"
          stroke="rgba(167,139,250,0.42)"
          strokeWidth="1.1"
        />

        {/* Interconnected neural edges */}
        <g stroke="rgba(96,165,250,0.28)" strokeWidth="1">
          <line x1="92" y1="146" x2="210" y2="92" />
          <line x1="210" y1="92" x2="328" y2="148" />
          <line x1="328" y1="148" x2="314" y2="278" />
          <line x1="314" y1="278" x2="210" y2="332" />
          <line x1="210" y1="332" x2="104" y2="274" />
          <line x1="104" y1="274" x2="92" y2="146" />
          <line x1="92" y1="146" x2="314" y2="278" strokeOpacity="0.16" />
          <line x1="328" y1="148" x2="104" y2="274" strokeOpacity="0.16" />
        </g>

        {/* Transparent glass sphere */}
        <circle
          cx="210"
          cy="210"
          r="94"
          fill="url(#cs-hero-sphere)"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.2"
        />
        {/* Inner metallic polygon */}
        <polygon
          points="210,154 258,182 258,238 210,266 162,238 162,182"
          fill="rgba(59,130,246,0.16)"
          stroke="rgba(147,197,253,0.55)"
          strokeWidth="1.2"
        />
        {/* Specular arc */}
        <path
          d="M156 162 C172 138, 214 130, 246 142"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Glowing nodes */}
        {[
          [92, 146, "#60A5FA"],
          [210, 92, "#A78BFA"],
          [328, 148, "#38BDF8"],
          [314, 278, "#8B5CF6"],
          [210, 332, "#60A5FA"],
          [104, 274, "#A78BFA"],
        ].map(([cx, cy, fill], i) => (
          <g key={i}>
            <circle cx={cx as number} cy={cy as number} r="8" fill={fill as string} fillOpacity="0.22" />
            <circle cx={cx as number} cy={cy as number} r="3.5" fill={fill as string} />
          </g>
        ))}
      </svg>
    </div>
  );
}
