"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type LazyMountProps = {
  children: ReactNode;
  rootMargin?: string;
  className?: string;
};

function isNearViewport(el: HTMLElement, rootMargin: string) {
  const margin = Number.parseInt(rootMargin, 10) || 0;
  const rect = el.getBoundingClientRect();
  return (
    rect.top <= window.innerHeight + margin &&
    rect.bottom >= -margin &&
    rect.left <= window.innerWidth + margin &&
    rect.right >= -margin
  );
}

/** Renders children only when near the viewport — same UI, fewer upfront downloads. */
export default function LazyMount({
  children,
  rootMargin = "400px",
  className,
}: LazyMountProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (mounted) return;
    const el = ref.current;
    if (!el) return;

    const mount = () => setMounted(true);

    if (isNearViewport(el, rootMargin)) {
      mount();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          mount();
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [mounted, rootMargin]);

  return (
    <div ref={ref} className={className}>
      {mounted ? children : null}
    </div>
  );
}
