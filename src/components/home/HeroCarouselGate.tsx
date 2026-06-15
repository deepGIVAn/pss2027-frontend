"use client";

import dynamic from "next/dynamic";

/** Same dimensions & spinner as CurvedCarousel — no visual change once loaded. */
function CarouselPlaceholder() {
  return (
    <div className="relative w-full overflow-hidden">
      <div className="w-full h-[280px] md:h-[500px] relative" aria-hidden />
      <div className="absolute inset-0 flex items-center justify-center z-20">
        <div className="w-10 h-10 border-[3px] border-black/10 border-t-[#007CBA] rounded-full animate-spin" />
      </div>
    </div>
  );
}

const CurvedCarousel = dynamic(() => import("./CurvedCarousel"), {
  ssr: false,
  loading: CarouselPlaceholder,
});

/**
 * Loads the Three.js carousel dynamically as a separate chunk on the client.
 */
export default function HeroCarouselGate() {
  return <CurvedCarousel />;
}

