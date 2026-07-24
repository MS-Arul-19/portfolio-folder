import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2990DB]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Button brand color: #2990DB
        primary:
          "bg-[#2990DB] text-white shadow-[0_0_40px_-8px_rgba(41,144,219,0.5)] hover:shadow-[0_0_48px_-6px_rgba(41,144,219,0.75)] hover:brightness-110",
        secondary:
          "border border-[#2990DB]/40 bg-[#2990DB]/10 text-foreground backdrop-blur-md hover:border-[#2990DB] hover:bg-[#2990DB]/20",
        outline:
          "border border-[#2990DB]/50 bg-transparent text-foreground hover:border-[#2990DB] hover:bg-[#2990DB]/10",
        ghost: "text-muted hover:bg-[#2990DB]/10 hover:text-[#2990DB]",
        link: "text-[#2990DB] underline-offset-4 hover:underline",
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
