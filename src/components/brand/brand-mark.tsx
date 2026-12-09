import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
  /** Compact lockup (header) vs full lockup with tagline (footer) vs emblem only */
  variant?: "compact" | "full" | "emblem";
  /** Surface tone the logo sits on */
  surface?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  /** Subtle hover lift & warm glow for interactive header links */
  interactive?: boolean;
  /** Kept for backwards compatibility with existing callers */
  showWordmark?: boolean;
  showDescriptor?: boolean;
}

const compactHeightMap = {
  sm: "h-7 sm:h-8",
  md: "h-8 sm:h-9",
  lg: "h-10 sm:h-11",
};

const fullHeightMap = {
  sm: "h-9 sm:h-10",
  md: "h-11 sm:h-12",
  lg: "h-12 sm:h-14",
};

const emblemSizeMap = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-12 w-12",
};

export function BrandMark({
  className,
  variant = "compact",
  surface = "light",
  size = "md",
  interactive = false,
  showWordmark = true,
  showDescriptor = false,
}: BrandMarkProps) {
  const effectiveVariant =
    !showWordmark ? "emblem" : showDescriptor ? "full" : variant;

  const hoverClasses = interactive
    ? "transition-all duration-300 ease-out hover:scale-[1.03] hover:drop-shadow-[0_6px_16px_rgba(255,106,26,0.28)] active:scale-[0.99]"
    : "";

  if (effectiveVariant === "emblem") {
    return (
      <span className={cn("inline-flex shrink-0 select-none", hoverClasses, className)}>
        <Image
          src="/brand/codeswift-emblem.png"
          alt="CodeSwift emblem"
          width={256}
          height={256}
          priority
          className={cn("object-contain", emblemSizeMap[size])}
        />
      </span>
    );
  }

  if (effectiveVariant === "full") {
    const src =
      surface === "dark"
        ? "/brand/codeswift-logo-full-dark.webp"
        : "/brand/codeswift-logo-full-light.webp";
    return (
      <span className={cn("inline-flex shrink-0 items-center select-none", hoverClasses, className)}>
        <Image
          src={src}
          alt="CodeSwift — Building Smarter. Moving Faster."
          width={582}
          height={136}
          className={cn("w-auto object-contain", fullHeightMap[size])}
        />
      </span>
    );
  }

  const src =
    surface === "dark"
      ? "/brand/codeswift-logo-dark.webp"
      : "/brand/codeswift-logo-light.webp";

  return (
    <span className={cn("inline-flex shrink-0 items-center select-none", hoverClasses, className)}>
      <Image
        src={src}
        alt="CodeSwift"
        width={479}
        height={112}
        priority
        className={cn("w-auto object-contain", compactHeightMap[size])}
      />
    </span>
  );
}
