import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Sub-chromatic theme: top-lit silver CTA, hairline graphite panels.
        primary:
          "bg-gradient-to-b from-[#FAFBFC] to-[#C9CED8] text-[#15161A] shadow-[0_0_36px_-10px_rgba(244,245,247,0.35)] hover:shadow-[0_0_44px_-8px_rgba(244,245,247,0.5)] hover:brightness-105",
        secondary:
          "border border-white/[0.12] bg-white/[0.04] text-foreground backdrop-blur-md hover:border-white/25 hover:bg-white/[0.07]",
        outline:
          "border border-white/20 bg-transparent text-foreground hover:border-white/40 hover:bg-white/[0.05]",
        ghost: "text-muted hover:bg-white/[0.06] hover:text-foreground",
        link: "text-secondary underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-13 px-8 py-3.5 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
