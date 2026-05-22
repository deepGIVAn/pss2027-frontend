"use client";

import React, { useContext, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { LenisContext } from "../common/LenisProvider";

export default function CurtainLoader() {
  const [isVisible, setIsVisible] = useState(false);
  const curtainRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const lenis = useContext(LenisContext);

  // 1. Initial storage check and shield removal
  useEffect(() => {
    const hasSeen = sessionStorage.getItem("pss2027_curtain_seen");
    const isPreview = typeof window !== "undefined" && window.location.search.includes("preview=true");

    if (!hasSeen || isPreview) {
      setIsVisible(true);
    } else {
      // Immediately clean up anti-flash shields if curtain isn't playing
      const shield = document.getElementById("curtain-shield");
      if (shield) shield.remove();
      document.body.style.visibility = "visible";
      document.documentElement.classList.remove("curtain-locked");
    }
  }, []);

  // 2. Scroll locking sync
  useEffect(() => {
    if (isVisible) {
      document.documentElement.classList.add("curtain-locked");
      if (lenis) {
        lenis.stop();
      }
    } else {
      document.documentElement.classList.remove("curtain-locked");
      if (lenis) {
        lenis.start();
      }
    }

    return () => {
      document.documentElement.classList.remove("curtain-locked");
      if (lenis) {
        lenis.start();
      }
    };
  }, [isVisible, lenis]);

  // 3. Cinematic animation sequence
  useEffect(() => {
    if (!isVisible) return;

    // Remove the layout-head blocking stylesheet so the component is fully interactive,
    // but the viewport remains black under the curtain.
    const shield = document.getElementById("curtain-shield");
    if (shield) shield.remove();
    document.body.style.visibility = "visible";

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setIsVisible(false);
          // Set flag in sessionStorage so it doesn't play again during this browser session
          sessionStorage.setItem("pss2027_curtain_seen", "true");
        },
      });

      // Step A: cinematic soft scale-in and fade-in of the golden PSS logo
      tl.fromTo(
        logoRef.current,
        { opacity: 0, scale: 0.88 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.1,
          ease: "power2.out",
        }
      );

      // Step B: short pause of elegance
      tl.to({}, { duration: 0.5 });

      // Step C: slide the entire panel (including nested logo) upward out of the viewport
      tl.to(curtainRef.current, {
        yPercent: -100,
        duration: 1.3,
        ease: "power4.inOut", // Premium slow-fast-slow easing curve
      });
    }, curtainRef);

    return () => {
      ctx.revert();
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      ref={curtainRef}
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#0A0B11] will-change-transform"
      style={{ transform: "translate3d(0, 0%, 0)" }}
    >
      <div className="relative flex flex-col items-center justify-center px-6">
        <Image
          ref={logoRef}
          src="/images/logo.png"
          alt="PSS 2027 Logo"
          width={280}
          height={93}
          priority
          unoptimized
          className="h-auto w-48 sm:w-60 md:w-72"
        />
      </div>
    </div>
  );
}
