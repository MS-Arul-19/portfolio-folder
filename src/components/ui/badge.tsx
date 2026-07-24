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
        primary: "border-primary/30 bg-primary/10 text-[#c4b5fd]",
        secondary: "border-secondary/30 bg-secondary/10 text-[#67e8f9]",
        accent: "border-accent/30 bg-accent/10 text-[#6ee7b7]",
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
