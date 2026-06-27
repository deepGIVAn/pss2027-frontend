"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import WebLayout from "../common/WebLayout";
import CurtainLoader from "./CurtainLoader";
import FloatingActionBar from "../common/FloatingActionBar";
import SponsorsChatOverlay from "../common/SponsorsChatOverlay";
import { MotionConfig } from "framer-motion";

interface HomeLayoutProps {
  children: React.ReactNode;
  footer?: boolean;
  animate?: boolean;
  header?: boolean;
}

export default function HomeLayout({
  children,
  footer = true,
  animate = true,
  header = true,
}: HomeLayoutProps) {
  const [showBar, setShowBar] = useState(false);
  const showBarRef = useRef(false);
  const [isIOS, setIsIOS] = useState(false);

  const scrollTo = useCallback((target: string) => {
    const el = document.querySelector(target);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
    const maxTouchPoints = typeof navigator !== "undefined" ? navigator.maxTouchPoints : 0;
    const isIOSDevice =
      /iPad|iPhone|iPod/.test(ua) ||
      (ua.includes("Mac") && maxTouchPoints > 1);
    setIsIOS(isIOSDevice);

    // Avoid running scroll listener on mobile since FloatingActionBar is only visible on desktop (hidden md:block).
    if (window.innerWidth < 768) return;

    let rafId: number | null = null;

    const updateShowBar = () => {
      rafId = null;
      const next = window.scrollY > 600;

      if (next !== showBarRef.current) {
        showBarRef.current = next;
        setShowBar(next);
      }
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateShowBar);
      }
    };

    updateShowBar();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <MotionConfig reducedMotion={isIOS ? "always" : "user"}>
      <WebLayout footer={footer} animate={animate} header={header}>
        <CurtainLoader>{children}</CurtainLoader>
      </WebLayout>
      <FloatingActionBar showBar={showBar} scrollTo={scrollTo} />
      <SponsorsChatOverlay />
    </MotionConfig>
  );
}
