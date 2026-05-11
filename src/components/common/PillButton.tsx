"use client";

import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

type PillButtonProps = ComponentProps<"button">;

export default function PillButton({ className, ...props }: PillButtonProps) {
  return (
    <button
      {...props}
      className={twMerge(
        "inline-flex items-center justify-center rounded-full bg-blue-primary px-6 py-2.5 text-sm font-medium text-white transition-colors hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blue-primary)] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
        className
      )}
    />
  );
}

