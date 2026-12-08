import { cn } from "@/lib/utils";
import type { DivisionVisualVariant } from "@/lib/services-catalog";

interface DivisionVisualFallbackProps {
  variant: DivisionVisualVariant;
  className?: string;
}

const variantLabels: Record<DivisionVisualVariant, string> = {
  ai: "Neural AI Core · 3D",
  web: "Spatial Web Layers · 3D",
  ml: "Predictive Lattice · 3D",
  finance: "Precision Ledger · 3D",
  management: "Modular Operations · 3D",
};

export function DivisionVisualFallback({
  variant,
  className,
}: DivisionVisualFallbackProps) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden select-none",
        className
      )}
      role="img"
      aria-label={variantLabels[variant]}
    >
      <div
        aria-hidden="true"
        className="absolute h-52 w-52 rounded-full blur-[65px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,106,26,0.42) 0%, rgba(255,179,128,0.22) 55%, transparent 75%)",
        }}
      />

      <svg
        viewBox="0 0 260 260"
        fill="none"
        className="relative h-[82%] w-[82%] max-h-[240px] max-w-[240px]"
        aria-hidden="true"
      >
        {variant === "ai" && (
          <g>
            <circle cx="130" cy="130" r="76" stroke="rgba(255,138,61,0.42)" strokeWidth="1.2" strokeDasharray="4 4" />
            <circle cx="130" cy="130" r="44" fill="rgba(255,106,26,0.18)" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
            <line x1="64" y1="92" x2="130" y2="130" stroke="rgba(255,179,128,0.45)" />
            <line x1="196" y1="92" x2="130" y2="130" stroke="rgba(255,106,26,0.55)" />
            <line x1="130" y1="50" x2="130" y2="130" stroke="rgba(255,255,255,0.45)" />
            <line x1="80" y1="186" x2="130" y2="130" stroke="rgba(255,106,26,0.55)" />
            <line x1="184" y1="186" x2="130" y2="130" stroke="rgba(255,179,128,0.45)" />
            {[
              [64, 92, "#FF6A1A"],
              [196, 92, "#FFB380"],
              [130, 50, "#FFFFFF"],
              [80, 186, "#FFB380"],
              [184, 186, "#FF6A1A"],
            ].map(([x, y, c], i) => (
              <circle key={i} cx={x as number} cy={y as number} r="5" fill={c as string} />
            ))}
          </g>
        )}

        {variant === "web" && (
          <g>
            <rect x="44" y="64" width="136" height="92" rx="14" fill="rgba(255,106,26,0.14)" stroke="rgba(255,179,128,0.45)" />
            <rect x="64" y="84" width="136" height="92" rx="14" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.28)" />
            <rect x="84" y="104" width="136" height="92" rx="14" fill="rgba(17,19,24,0.82)" stroke="rgba(255,106,26,0.65)" />
            <line x1="100" y1="126" x2="176" y2="126" stroke="rgba(255,255,255,0.55)" strokeWidth="2" strokeLinecap="round" />
            <line x1="100" y1="144" x2="196" y2="144" stroke="rgba(255,106,26,0.75)" strokeWidth="2" strokeLinecap="round" />
            <line x1="100" y1="162" x2="156" y2="162" stroke="rgba(255,179,128,0.6)" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {variant === "ml" && (
          <g>
            {[
              [56, 152, 46, "#FF8A3D"],
              [92, 126, 72, "#FF6A1A"],
              [128, 96, 102, "#FFB380"],
              [164, 72, 126, "#FF6A1A"],
              [200, 108, 90, "#F5E9DC"],
            ].map(([x, y, h, c], i) => (
              <rect
                key={i}
                x={x as number}
                y={y as number}
                width="20"
                height={h as number}
                rx="6"
                fill={c as string}
                fillOpacity="0.3"
                stroke={c as string}
                strokeOpacity="0.75"
              />
            ))}
            <path
              d="M66 132 L102 106 L138 82 L174 58 L210 88"
              stroke="#FFB380"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {variant === "finance" && (
          <g>
            <ellipse cx="130" cy="130" rx="84" ry="40" transform="rotate(-24 130 130)" stroke="rgba(255,106,26,0.65)" strokeWidth="1.5" />
            <ellipse cx="130" cy="130" rx="84" ry="40" transform="rotate(24 130 130)" stroke="rgba(245,233,220,0.55)" strokeWidth="1.4" />
            <polygon
              points="130,68 176,130 130,192 84,130"
              fill="rgba(255,106,26,0.2)"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="1.4"
            />
          </g>
        )}

        {variant === "management" && (
          <g>
            <rect x="98" y="98" width="64" height="64" rx="14" fill="rgba(255,106,26,0.22)" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" />
            {[
              [44, 54],
              [172, 54],
              [44, 166],
              [172, 166],
            ].map(([x, y], i) => (
              <g key={i}>
                <line x1={x + 22} y1={y + 22} x2="130" y2="130" stroke="rgba(255,179,128,0.4)" />
                <rect x={x} y={y} width="44" height="44" rx="10" fill="rgba(245,233,220,0.14)" stroke="rgba(255,138,61,0.5)" />
              </g>
            ))}
          </g>
        )}
      </svg>

      <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-black/55 px-2.5 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-slate-300 backdrop-blur-md">
        {variantLabels[variant]}
      </span>
    </div>
  );
}
