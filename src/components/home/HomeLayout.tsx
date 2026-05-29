"use client";

import { useContext, useCallback, useEffect, useState } from "react";
import { LenisContext } from "../common/LenisProvider";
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
    const handleScroll = () => {
      const sections = document.querySelectorAll("section");
      // The 3rd section is at index 2 (0-indexed: Hero = 0, Wisdom = 1, Testimonial = 2)
      const targetSection = sections[2];
      if (targetSection) {
        const rect = targetSection.getBoundingClientRect();
        // Show the bar if the top of the 3rd section has entered the viewport
        setShowBar(rect.top <= window.innerHeight);
      } else {
        // Fallback threshold scroll position
        const y = lenis ? lenis.scroll : window.scrollY;
        setShowBar(y > 700);
      }
    };

    // Initial check
    handleScroll();

    if (lenis) {
      const unsub = lenis.on("scroll", handleScroll);
      return () => unsub();
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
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


