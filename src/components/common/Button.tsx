/* eslint-disable react/prop-types */
"use client";

import type { HTMLMotionProps } from "framer-motion";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export type ButtonSize = "sm" | "md" | "lg";
export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  children?: ReactNode;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  className?: string;
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-11 px-5 text-base",
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-blue-primary text-white hover:brightness-95 focus-visible:ring-[var(--blue-primary)]",
  secondary:
    "bg-black/5 text-black hover:bg-black/10 focus-visible:ring-black/30",
  outline:
    "border border-black/15 bg-transparent text-black hover:bg-black/5 focus-visible:ring-black/30",
  ghost:
    "bg-transparent text-black hover:bg-black/5 focus-visible:ring-black/30",
};

function Button({
  className,
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  icon,
  iconPosition = "left",
  ...props
}: ButtonProps) {
  const hasIcon = Boolean(icon);
  const content = (
    <>
      {hasIcon && iconPosition === "left" && (
        <span className="shrink-0">{icon}</span>
      )}
      {children && (
        <span className="relative inline-flex overflow-hidden">
          <span className="translate-y-0 skew-y-0 transition ease-in-out duration-500 group-hover:translate-y-[-200%] group-hover:skew-y-6">
            {children}
          </span>
          <span className="absolute translate-y-[200%] skew-y-6 transition ease-in-out duration-500 group-hover:translate-y-0 group-hover:skew-y-0">
            {children}
          </span>
        </span>
      )}
      {hasIcon && iconPosition === "right" && (
        <span className="shrink-0">{icon}</span>
      )}
    </>
  );

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 600, damping: 35 }}
      {...props}
      className={twMerge(
        "group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
        sizeClasses[size],
        variantClasses[variant],
        fullWidth ? "w-full" : "",
        className
      )}
    >
      {content}
    </motion.button>
  );
}

export default Button;
