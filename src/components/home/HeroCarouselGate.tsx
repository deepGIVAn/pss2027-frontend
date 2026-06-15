"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

/** Same dimensions & spinner as CurvedCarousel — no visual change once loaded. */
function CarouselPlaceholder() {
  return (
    <div className="relative w-full overflow-hidden">
      <div className="w-full h-[280px] md:h-[500px] relative" aria-hidden />
      <div className="absolute inset-0 flex items-center justify-center z-20">
        <div className="w-10 h-10 border-[3px] border-white/20 border-t-white rounded-full animate-spin" />
      </div>
    </div>
  );
}

const CurvedCarousel = dynamic(() => import("./CurvedCarousel"), {
  ssr: false,
  loading: CarouselPlaceholder,
});

/**
 * Defers the Three.js chunk until after hero text paints (requestIdleCallback).
 * UI is identical to the original — same 3D carousel, same placeholder while loading.
 */
export default function HeroCarouselGate() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const activate = () => setReady(true);

    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(activate, { timeout: 1600 });
      return () => window.cancelIdleCallback(id);
    }

    const timer = window.setTimeout(activate, 300);
    return () => window.clearTimeout(timer);
  }, []);

  if (!ready) {
    return <CarouselPlaceholder />;
  }

  return <CurvedCarousel />;
}
