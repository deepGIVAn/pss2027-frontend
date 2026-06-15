"use client";

import {
  memo,
  useLayoutEffect,
  useRef,
  type ComponentProps,
} from "react";
import { twMerge } from "tailwind-merge";

const TEXT_BASE = "#1d2324";
const TEXT_HIGHLIGHT = "#6ec8f0";
const TEXT_MID = "#007cba";

const GRADIENT_IMAGE = `linear-gradient(90deg, ${TEXT_BASE} 0%, ${TEXT_BASE} 35%, ${TEXT_MID} 44%, ${TEXT_HIGHLIGHT} 50%, ${TEXT_MID} 56%, ${TEXT_BASE} 65%, ${TEXT_BASE} 100%)`;

function applyGradientStyles(el: HTMLElement, position = "0% center") {
  el.style.setProperty("background-image", GRADIENT_IMAGE);
  el.style.setProperty("background-size", "200% 100%");
  el.style.setProperty("background-repeat", "no-repeat");
  el.style.setProperty("background-position", position);
  el.style.setProperty("-webkit-background-clip", "text");
  el.style.setProperty("background-clip", "text");
  el.style.setProperty("-webkit-text-fill-color", "transparent");
  el.style.setProperty("color", "transparent");
}

type SweepTextProps = {
  label: string;
  className?: string;
};

const SweepText = memo(function SweepText({
  label,
  className,
}: SweepTextProps) {
  const overlayRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = overlayRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    applyGradientStyles(el, reducedMotion ? "50% center" : "0% center");

    if (!reducedMotion) {
      el.classList.add("animate-text-sweep");
    }
  }, []);

  return (
    <span className={twMerge("relative inline-block", className)}>
      <span className="text-[#1d2324]">{label}</span>
      <span
        ref={overlayRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-clip-text text-transparent"
      >
        {label}
      </span>
    </span>
  );
});

import Link from "next/link";

type SweepNavLinkProps = 
  | (ComponentProps<"button"> & { label: string; href?: undefined; variant?: "desktop" | "mobile" })
  | (ComponentProps<typeof Link> & { label: string; href: string; variant?: "desktop" | "mobile" });

function SweepNavLink({
  label,
  className,
  variant = "desktop",
  ...props
}: SweepNavLinkProps) {
  const commonClassName = twMerge(
    "group relative font-semibold tracking-wide",
    variant === "desktop" && "text-[13px]",
    variant === "mobile" && "text-[18px] font-medium tracking-wider",
    className
  );

  const content = (
    <>
      <SweepText
        label={label}
        className={variant === "desktop" ? "tracking-[-0.03em]" : undefined}
      />
      <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-black transition-transform duration-250 group-hover:scale-x-100" />
    </>
  );

  if ("href" in props && props.href) {
    const { href, ...linkProps } = props as ComponentProps<typeof Link> & { href: string };
    return (
      <Link href={href} {...linkProps} className={commonClassName}>
        {content}
      </Link>
    );
  }

  const { ...buttonProps } = props as ComponentProps<"button">;
  return (
    <button type="button" {...buttonProps} className={commonClassName}>
      {content}
    </button>
  );
}

export default memo(SweepNavLink);
