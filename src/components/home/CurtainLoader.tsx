"use client";

import React, { useContext, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { LenisContext } from "../common/LenisProvider";

function removeSsrCover() {
  document.getElementById("curtain-ssr-cover")?.remove();
}

function revealPage() {
  document.documentElement.classList.remove("curtain-pending");
}

function dismissCurtain() {
  removeSsrCover();
  revealPage();
  document.documentElement.classList.remove("curtain-locked");
}

function shouldPlayCurtain() {
  const hasSeen = sessionStorage.getItem("pss2027_curtain_seen");
  const isPreview = window.location.search.includes("preview=true");
  return !hasSeen || isPreview;
}

export default function CurtainLoader() {
  const [isVisible, setIsVisible] = useState(false);
  const curtainRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);
  const lenis = useContext(LenisContext);

  useLayoutEffect(() => {
    if (!shouldPlayCurtain()) {
      dismissCurtain();
      return;
    }

    document.documentElement.classList.add("curtain-locked", "curtain-pending");
    setIsVisible(true);
  }, []);

  useLayoutEffect(() => {
    if (!isVisible) {
      document.documentElement.classList.remove("curtain-locked");
      lenis?.start();
      return;
    }

    document.documentElement.classList.add("curtain-locked");
    lenis?.stop();

    const curtain = curtainRef.current;
    const logo = logoWrapRef.current;
    if (!curtain || !logo) return;

    removeSsrCover();
    completedRef.current = false;

    const ctx = gsap.context(() => {
      gsap.set(logo, { opacity: 0, scale: 0.9 });

      const tl = gsap.timeline({
        onComplete: () => {
          completedRef.current = true;
          sessionStorage.setItem("pss2027_curtain_seen", "true");
          setIsVisible(false);
        },
      });

      tl.to(logo, {
        opacity: 1,
        scale: 1,
        duration: 0.75,
        ease: "power2.out",
      });

      tl.to({}, { duration: 0.2 });

      tl.to(curtain, {
        yPercent: -100,
        duration: 0.95,
        ease: "power3.inOut",
        onStart: () => {
          revealPage();
        },
      });
    }, curtain);

    return () => {
      if (!completedRef.current) ctx.revert();
    };
  }, [isVisible, lenis]);

  if (!isVisible) return null;

  return (
    <div
      ref={curtainRef}
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#0A0B11] will-change-transform"
      style={{ transform: "translate3d(0, 0%, 0)" }}
    >
      <div
        ref={logoWrapRef}
        className="relative flex flex-col items-center justify-center px-6 opacity-0"
      >
        <Image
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
