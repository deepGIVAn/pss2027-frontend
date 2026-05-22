"use client";

import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

type TicketsNavLinkProps = ComponentProps<"button"> & {
  variant?: "desktop" | "mobile";
};

export default function TicketsNavLink({
  className,
  variant = "desktop",
  ...props
}: TicketsNavLinkProps) {
  return (
    <button
      type="button"
      {...props}
      className={twMerge(
        "group relative font-bold tracking-wide transition-colors",
        variant === "desktop" &&
          "text-[13px] text-black/80 hover:text-black",
        variant === "mobile" && "text-2xl font-light tracking-wide",
        className
      )}
    >
      <span className="tickets-nav-gradient-text">TICKETS</span>
      <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-black transition-transform duration-250 group-hover:scale-x-100" />
    </button>
  );
}
