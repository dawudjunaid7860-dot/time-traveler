"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "gold" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"> {
  variant?: Variant;
  size?: Size;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-tt-teal text-tt-void shadow-[0_4px_0_0_rgba(15,118,110,1)] hover:brightness-105 active:shadow-[0_1px_0_0_rgba(15,118,110,1)] active:translate-y-[3px]",
  secondary:
    "bg-tt-coral text-white shadow-[0_4px_0_0_rgba(185,28,28,0.9)] hover:brightness-105 active:shadow-[0_1px_0_0_rgba(185,28,28,0.9)] active:translate-y-[3px]",
  gold:
    "bg-tt-gold text-tt-ink shadow-[0_4px_0_0_rgba(161,98,7,1)] hover:brightness-105 active:shadow-[0_1px_0_0_rgba(161,98,7,1)] active:translate-y-[3px]",
  ghost:
    "bg-tt-indigo-lighter text-tt-parchment border border-white/10 hover:bg-tt-indigo-light",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-4 py-2 text-sm rounded-xl",
  md: "px-6 py-3 text-base rounded-2xl",
  lg: "px-8 py-4 text-lg rounded-2xl",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, disabled, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileTap={disabled ? undefined : { scale: 0.97 }}
        disabled={disabled}
        className={cn(
          "font-display font-semibold transition-all duration-150 inline-flex items-center justify-center gap-2",
          "disabled:opacity-40 disabled:cursor-not-allowed disabled:active:translate-y-0 disabled:shadow-none",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...(props as HTMLMotionProps<"button">)}
      >
        {children}
      </motion.button>
    );
  }
);
Button.displayName = "Button";
