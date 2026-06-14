"use client";

import { useContext, useCallback, useEffect, useRef, useState } from "react";
import { LenisContext } from "../common/LenisContext";
import WebLayout from "../common/WebLayout";
import CurtainLoader from "./CurtainLoader";
import FloatingActionBar from "../common/FloatingActionBar";
import SponsorsChatOverlay from "../common/SponsorsChatOverlay";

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
  const lenis = useContext(LenisContext);
  const [showBar, setShowBar] = useState(false);
  const showBarRef = useRef(false);

  const scrollTo = useCallback(
    (target: string) => {
      if (lenis) {
        try {
          lenis.scrollTo(target);
          return;
        } catch {
          // fallback
        }
      }
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    },
    [lenis]
  );

  useEffect(() => {
    let rafId: number | null = null;

    const updateShowBar = () => {
      rafId = null;
      const sections = document.querySelectorAll("section");
      const targetSection = sections[2];
      let next = false;

      if (targetSection) {
        next = targetSection.getBoundingClientRect().top <= window.innerHeight;
      } else {
        const y = lenis ? lenis.scroll : window.scrollY;
        next = y > 700;
      }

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

    if (lenis) {
      const unsub = lenis.on("scroll", scheduleUpdate);
      return () => {
        unsub();
        if (rafId !== null) cancelAnimationFrame(rafId);
      };
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [lenis]);

  return (
    <WebLayout footer={footer} animate={animate} header={header}>
      <CurtainLoader>{children}</CurtainLoader>
      
      {/* Floating Bottom Action Bar */}
      <FloatingActionBar showBar={showBar} scrollTo={scrollTo} />

      {/* Sponsors Floating Chat Overlay */}
      <SponsorsChatOverlay />
    </WebLayout>
  );
}
