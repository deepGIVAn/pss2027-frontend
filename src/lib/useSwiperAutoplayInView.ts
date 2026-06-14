"use client";

import { useEffect, type RefObject } from "react";
import type { Swiper as SwiperType } from "swiper";

/** Pauses Swiper autoplay while the section is off-screen. */
export function useSwiperAutoplayInView(
  sectionRef: RefObject<HTMLElement | null>,
  swiper: SwiperType | null
) {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !swiper?.autoplay) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          swiper.autoplay.start();
        } else {
          swiper.autoplay.stop();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [sectionRef, swiper]);
}
