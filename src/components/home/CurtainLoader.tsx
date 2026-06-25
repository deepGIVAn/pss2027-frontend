"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const EASE_CURTAIN = [0.65, 0, 0.35, 1] as const;

function shouldPlayCurtain() {
  try {
    if (typeof window === "undefined" || !window.sessionStorage) return true;
    const hasSeen = sessionStorage.getItem("pss2027_curtain_seen");
    const isPreview = window.location.search.includes("preview=true");
    return !hasSeen || isPreview;
  } catch (e) {
    console.warn("sessionStorage access failed:", e);
    return true;
  }
}

function lockScroll() {
  document.documentElement.style.overflow = "hidden";
  document.body.style.overflow = "hidden";
}

function unlockScroll() {
  document.documentElement.style.overflow = "";
  document.body.style.overflow = "";
}

type CurtainLoaderProps = {
  children: React.ReactNode;
};

export default function CurtainLoader({ children }: CurtainLoaderProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [contentRevealed, setContentRevealed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const logoDoneRef = useRef(false);

  useEffect(() => {
    const isMobileViewport = window.matchMedia("(max-width: 767px)").matches;
    const playCurtain = shouldPlayCurtain();

    if (isMobileViewport) {
      setIsMobile(true);
      setContentRevealed(true);
      setIsVisible(false);
      return;
    }

    const timer = setTimeout(() => {
      setIsMobile(false);
      if (!playCurtain) {
        setContentRevealed(true);
      } else {
        logoDoneRef.current = false;
        setIsVisible(true);
      }
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isVisible) {
      lockScroll();
    } else {
      unlockScroll();
    }
    return () => {
      unlockScroll();
    };
  }, [isVisible]);

  const handleLogoComplete = () => {
    if (logoDoneRef.current) return;
    logoDoneRef.current = true;
    setContentRevealed(true);
    setIsExiting(true);
  };

  const handleCurtainComplete = () => {
    try {
      if (typeof window !== "undefined" && window.sessionStorage) {
        sessionStorage.setItem("pss2027_curtain_seen", "true");
      }
    } catch (e) {
      console.warn("Failed to set sessionStorage:", e);
    }
    setIsVisible(false);
    setIsExiting(false);
  };

  const hideContent = isVisible && !contentRevealed && !isMobile;

  const logoDuration = isMobile ? 0.35 : 0.75;
  const exitDuration = isMobile ? 0.5 : 0.95;
  const exitDelay = isMobile ? 0.15 : 0.68;

  return (
    <div className="relative">
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#0A0B11] will-change-transform"
          style={{ transform: "translate3d(0, 0%, 0)" }}
          initial={{ y: "0%" }}
          animate={{ y: isExiting ? "-100%" : "0%" }}
          transition={{
            duration: isExiting ? exitDuration : 0,
            delay: isExiting ? exitDelay : 0,
            ease: EASE_CURTAIN,
          }}
          onAnimationComplete={() => {
            if (isExiting) handleCurtainComplete();
          }}
        >
          <motion.div
            className="relative flex flex-col items-center justify-center px-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: logoDuration, ease: EASE_OUT }}
            onAnimationComplete={handleLogoComplete}
          >
            <Image
              src="/images/logo.png"
              alt="PSS 2027 Logo"
              width={288}
              height={158}
              priority
              sizes="(max-width: 768px) 192px, 288px"
              className="h-auto w-48 sm:w-60 md:w-72 object-contain"
            />
          </motion.div>
        </motion.div>
      )}

      <div className={hideContent ? "invisible pointer-events-none" : undefined}>
        {children}
      </div>
    </div>
  );
}
