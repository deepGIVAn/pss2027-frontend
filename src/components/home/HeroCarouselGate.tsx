"use client";

import React, { useEffect, useState } from "react";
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

const CssCarousel = dynamic(() => import("./CssCarousel"), {
  ssr: false,
  loading: CarouselPlaceholder,
});

/**
 * Loads the appropriate carousel dynamically as a separate chunk on the client.
 * Bypasses Three.js WebGL on iOS to prevent browser hangs and crashes.
 */
export default function HeroCarouselGate() {
  const [isIOS, setIsIOS] = useState(false);
  const [isIPhone, setIsIPhone] = useState(false);
  const [isIPad, setIsIPad] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const userAgent = typeof navigator !== "undefined" ? navigator.userAgent : "";
    const maxTouchPoints = typeof navigator !== "undefined" ? navigator.maxTouchPoints : 0;
    const isIOSDevice =
      /iPad|iPhone|iPod/.test(userAgent) ||
      (userAgent.includes("Mac") && maxTouchPoints > 1);

    const isIPhoneDevice = /iPhone|iPod/.test(userAgent);
    const isIPadDevice = isIOSDevice && !isIPhoneDevice;

    const timer = setTimeout(() => {
      setMounted(true);
      setIsIOS(isIOSDevice);
      setIsIPhone(isIPhoneDevice);
      setIsIPad(isIPadDevice);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  if (!mounted) {
    return (
      <div className="relative z-[6] mt-8 md:mt-[-100px] mb-[-15px] md:mb-0 w-full 2xl:mt-[-65px]">
        <CarouselPlaceholder />
      </div>
    );
  }

  const marginClass = isIPhone
    ? "mb-[-50px]"
    : isIPad
    ? "mb-[-70px]"
    : "mb-[-15px]";

  const topMarginClass = isIPhone
    ? "mb-[-65px] mt-[-45px] md:mt-[-125px]"
    : isIPad
    ? "mt-[-75px] md:mt-[-200px]"
    : "mt-8 md:mt-[-100px]";

  return (
    <div className={`relative z-[6] ${topMarginClass} ${marginClass} md:mb-0 w-full 2xl:mt-[-65px]`}>
      {isIOS ? <CssCarousel /> : <CurvedCarousel />}
    </div>
  );
}

