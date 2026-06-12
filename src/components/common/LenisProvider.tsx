"use client";

import { createContext, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export const LenisContext = createContext<Lenis | null>(null);

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  // const lenisRef = useRef<Lenis | null>(null);
  // const [lenis, setLenis] = useState<Lenis | null>(null);

  // useEffect(() => {
  //   const instance = new Lenis({
  //     duration: 1.4,
  //     easing: (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  //     orientation: "vertical",
  //     gestureOrientation: "vertical",
  //     smoothWheel: true,
  //     wheelMultiplier: 1,
  //     touchMultiplier: 2,
  //     infinite: false,
  //   });

  //   lenisRef.current = instance;
  //   setLenis(instance);

  //   instance.on("scroll", ScrollTrigger.update);

  //   let rafId = 0;
  //   const raf = (time: number) => {
  //     instance.raf(time);
  //     rafId = requestAnimationFrame(raf);
  //   };
  //   rafId = requestAnimationFrame(raf);

  //   gsap.ticker.lagSmoothing(0);

  //   return () => {
  //     cancelAnimationFrame(rafId);
  //     instance.destroy();
  //     lenisRef.current = null;
  //     setLenis(null);
  //   };
  // }, []);

  useEffect(() => {
    // Lenis is disabled for now. Native smooth scroll is used.
    return () => {};
  }, []);

  // const value = useMemo(() => lenis ?? lenisRef.current, [lenis]);
  const value = null;

  return <LenisContext.Provider value={value}>{children}</LenisContext.Provider>;
}
