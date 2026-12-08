import { cn } from "@/lib/utils";

export interface GradientBackgroundProps {
  className?: string;
  showGrid?: boolean;
  intensity?: "subtle" | "standard" | "vivid";
}

export function GradientBackground({ className }: GradientBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#FAF8F5]",
        className
      )}
    >
      {/* Top-right warm orange-peach ambient wave */}
      <div
        className="absolute -right-32 -top-32 h-[38rem] w-[44rem] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle at center, rgba(255, 122, 47, 0.24) 0%, rgba(255, 179, 128, 0.14) 48%, transparent 74%)",
        }}
      />

      {/* Mid-left soft peach glow */}
      <div
        className="absolute -left-40 top-[30%] h-[32rem] w-[32rem] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle at center, rgba(255, 138, 61, 0.16) 0%, rgba(255, 214, 184, 0.1) 50%, transparent 74%)",
        }}
      />

      {/* Bottom-right warm glow */}
      <div
        className="absolute -bottom-36 -right-24 h-[34rem] w-[42rem] rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle at center, rgba(255, 106, 26, 0.18) 0%, rgba(255, 196, 156, 0.12) 48%, transparent 74%)",
        }}
      />
    </div>
  );
}
