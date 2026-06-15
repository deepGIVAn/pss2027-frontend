"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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
  const [showBar, setShowBar] = useState(false);
  const showBarRef = useRef(false);

  const scrollTo = useCallback((target: string) => {
    const el = document.querySelector(target);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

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
        next = window.scrollY > 700;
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
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <WebLayout footer={footer} animate={animate} header={header}>
      <CurtainLoader>{children}</CurtainLoader>
      <FloatingActionBar showBar={showBar} scrollTo={scrollTo} />
      <SponsorsChatOverlay />
    </WebLayout>
  );
}
