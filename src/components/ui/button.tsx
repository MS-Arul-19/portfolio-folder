import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Electric-blue theme: gradient #2563EB → #38BDF8 with soft neon glow.
        primary:
          "bg-gradient-to-r from-[#2563EB] to-[#38BDF8] text-white shadow-[0_0_40px_-8px_rgba(37,99,235,0.6)] hover:shadow-[0_0_52px_-6px_rgba(56,189,248,0.7)] hover:brightness-110",
        secondary:
          "border border-[#3B82F6]/40 bg-[#2563EB]/10 text-foreground backdrop-blur-md hover:border-[#60A5FA] hover:bg-[#2563EB]/20 hover:shadow-[0_0_32px_-10px_rgba(59,130,246,0.5)]",
        outline:
          "border border-[#3B82F6]/50 bg-transparent text-foreground hover:border-[#60A5FA] hover:bg-[#2563EB]/10",
        ghost: "text-muted hover:bg-[#2563EB]/10 hover:text-[#60A5FA]",
        link: "text-[#38BDF8] underline-offset-4 hover:underline",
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
