"use client";

import {
  memo,
  useEffect,
  useLayoutEffect,
  useRef,
  type ComponentProps,
} from "react";
import { twMerge } from "tailwind-merge";

const SWEEP_DURATION_MS = 6000;
const TEXT_BASE = "#1d2324";
const TEXT_HIGHLIGHT = "#6ec8f0";
const TEXT_MID = "#007cba";

const GRADIENT_IMAGE = `linear-gradient(90deg, ${TEXT_BASE} 0%, ${TEXT_BASE} 35%, ${TEXT_MID} 44%, ${TEXT_HIGHLIGHT} 50%, ${TEXT_MID} 56%, ${TEXT_BASE} 65%, ${TEXT_BASE} 100%)`;

function easeInOut(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

function getSweepBackgroundPosition(elapsedMs: number): string {
  const cycle = (elapsedMs % SWEEP_DURATION_MS) / SWEEP_DURATION_MS;
  const half = cycle < 0.5 ? cycle * 2 : (1 - cycle) * 2;
  return `${easeInOut(half) * 100}% center`;
}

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

type TicketsSweepTextProps = {
  className?: string;
};

const TicketsSweepText = memo(function TicketsSweepText({
  className,
}: TicketsSweepTextProps) {
  const overlayRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef<number | null>(null);
  const startMsRef = useRef<number | null>(null);
  const visibleRef = useRef(true);

  useLayoutEffect(() => {
    const el = overlayRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    applyGradientStyles(el, reducedMotion ? "50% center" : "0% center");
  }, []);

  useEffect(() => {
    const el = overlayRef.current;
    if (!el) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const stopLoop = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      startMsRef.current = null;
    };

    const applyReducedMotion = () => {
      stopLoop();
      applyGradientStyles(el, "50% center");
    };

    const tick = (now: number) => {
      if (!visibleRef.current) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }
      if (startMsRef.current === null) startMsRef.current = now;
      el.style.setProperty(
        "background-position",
        getSweepBackgroundPosition(now - startMsRef.current)
      );
      rafRef.current = requestAnimationFrame(tick);
    };

    const startAnimation = () => {
      applyGradientStyles(el, "0% center");
      startMsRef.current = null;
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    if (motionQuery.matches) {
      applyReducedMotion();
    } else {
      startAnimation();
    }

    const onMotionChange = () => {
      if (motionQuery.matches) applyReducedMotion();
      else startAnimation();
    };
    motionQuery.addEventListener("change", onMotionChange);

    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry?.isIntersecting ?? true;
      },
      { threshold: 0 }
    );
    observer.observe(el);

    return () => {
      motionQuery.removeEventListener("change", onMotionChange);
      observer.disconnect();
      stopLoop();
    };
  }, []);

  return (
    <span className={twMerge("relative inline-block", className)}>
      <span className="text-[#1d2324]">TICKETS</span>
      <span
        ref={overlayRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-clip-text text-transparent"
      >
        TICKETS
      </span>
    </span>
  );
});

type TicketsNavLinkProps = ComponentProps<"button"> & {
  variant?: "desktop" | "mobile";
};

function TicketsNavLink({
  className,
  variant = "desktop",
  ...props
}: TicketsNavLinkProps) {
  return (
    <button
      type="button"
      {...props}
      className={twMerge(
        "group relative font-semibold tracking-wide",
        variant === "desktop" && "text-[13px]",
        variant === "mobile" && "text-2xl font-light tracking-wide",
        className
      )}
    >
      <TicketsSweepText
        className={variant === "desktop" ? "tracking-[-0.03em]" : undefined}
      />
      <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-black transition-transform duration-250 group-hover:scale-x-100" />
    </button>
  );
}

export default memo(TicketsNavLink);
