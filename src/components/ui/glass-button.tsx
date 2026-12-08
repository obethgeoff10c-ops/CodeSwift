import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const glassButtonVariants = cva(
  [
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full font-semibold",
    "transition-all duration-300 ease-out cursor-pointer select-none",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A1A]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F2]",
    "disabled:pointer-events-none disabled:opacity-45",
  ],
  {
    variants: {
      variant: {
        primary: [
          "text-white border border-[#FF8A3D]/40",
          "bg-gradient-to-r from-[#FF6A1A] via-[#FF7A29] to-[#E85507]",
          "shadow-[0_14px_34px_-10px_rgba(255,106,26,0.62),inset_0_1px_0_rgba(255,255,255,0.35)]",
          "hover:brightness-105 hover:shadow-[0_18px_40px_-10px_rgba(255,106,26,0.75)]",
          "active:scale-[0.985]",
        ],
        dark: [
          "text-white border border-black/15 bg-[#111318]",
          "shadow-[0_12px_28px_-10px_rgba(17,19,24,0.45)]",
          "hover:bg-[#FF6A1A] hover:border-[#FF6A1A]",
          "active:scale-[0.985]",
        ],
        glass: [
          "text-[#111318] border border-black/10 bg-white/85 backdrop-blur-xl",
          "shadow-[0_12px_28px_-14px_rgba(17,19,24,0.16),inset_0_1px_0_rgba(255,255,255,1)]",
          "hover:border-[#FF6A1A]/40 hover:bg-white hover:text-[#FF6A1A]",
          "active:scale-[0.985]",
        ],
        outline: [
          "text-[#111318] border border-black/14 bg-transparent",
          "hover:border-[#FF6A1A] hover:bg-[#FFF2E6]/70 hover:text-[#FF6A1A]",
          "active:scale-[0.985]",
        ],
        ghost: [
          "text-[#4B5563] border border-transparent bg-transparent",
          "hover:bg-black/[0.04] hover:text-[#111318]",
        ],
      },
      size: {
        sm: "h-9 px-4 text-xs tracking-wide",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-7 text-[0.9375rem]",
        icon: "h-10 w-10 p-0",
      },
    },
    defaultVariants: {
      variant: "glass",
      size: "md",
    },
  }
);

export interface GlassButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof glassButtonVariants> {
  asChild?: boolean;
}

export const GlassButton = React.forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    if (asChild) {
      return (
        <Comp
          ref={ref}
          data-cursor="interactive"
          className={cn(glassButtonVariants({ variant, size, className }))}
          {...props}
        >
          {children}
        </Comp>
      );
    }

    return (
      <Comp
        ref={ref}
        data-cursor="interactive"
        className={cn(glassButtonVariants({ variant, size, className }))}
        {...props}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
        />
        <span className="relative z-10 inline-flex items-center justify-center gap-2">
          {children}
        </span>
      </Comp>
    );
  }
);

GlassButton.displayName = "GlassButton";
