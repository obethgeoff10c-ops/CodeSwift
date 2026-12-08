import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.12em] transition-colors",
  {
    variants: {
      variant: {
        glass:
          "border-white/12 bg-white/[0.045] text-slate-200 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]",
        blue: "border-blue-400/30 bg-blue-500/12 text-blue-200 shadow-[inset_0_1px_0_rgba(147,197,253,0.2)]",
        violet:
          "border-violet-400/30 bg-violet-500/12 text-violet-200 shadow-[inset_0_1px_0_rgba(196,181,253,0.2)]",
        outline: "border-white/15 bg-transparent text-slate-300",
      },
    },
    defaultVariants: {
      variant: "glass",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
