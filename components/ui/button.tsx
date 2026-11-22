import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-[10px] border border-transparent font-semibold transition-all duration-200 will-change-transform after:pointer-events-none after:absolute after:inset-0 after:-translate-x-[120%] after:bg-gradient-to-r after:from-transparent after:via-white/35 after:to-transparent after:content-[''] hover:after:translate-x-[120%] hover:after:transition-transform hover:after:duration-700 disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[0_8px_20px_-8px_rgba(39,95,91,.7)] hover:-translate-y-0.5 hover:bg-teal2",
        outline: "border-line bg-white text-primary hover:-translate-y-0.5 hover:border-primary",
        white: "bg-white text-primary hover:-translate-y-0.5",
        ghost: "text-foreground hover:bg-mint",
      },
      size: {
        default: "px-[22px] py-[13px] text-sm",
        sm: "px-5 py-2.5 text-[12.5px]",
        icon: "h-[42px] w-[42px] rounded-[9px] p-0",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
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
        data-ripple=""
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
