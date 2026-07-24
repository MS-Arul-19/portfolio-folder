import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs font-medium transition-colors duration-300",
  {
    variants: {
      variant: {
        default:
          "border-white/10 bg-white/[0.04] text-muted hover:border-white/20 hover:text-foreground",
        primary: "border-white/[0.16] bg-white/[0.06] text-[#F4F5F7]",
        secondary: "border-white/[0.12] bg-white/[0.04] text-[#C9CED8]",
        accent: "border-white/[0.12] bg-white/[0.05] text-[#DDE1E8]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
