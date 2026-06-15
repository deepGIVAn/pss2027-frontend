"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IconShare, IconPlus, IconX, IconDownload, IconDeviceMobile, IconDots } from "@tabler/icons-react";
import Link from "next/link";
import { Path } from "@/src/lib/path";


export default function PWAInstallPrompt() {
  const [isVisible, setIsVisible] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    // Only execute on client-side
    if (typeof window === "undefined") return;

    // 1. Check if already installed / running in standalone mode
    const isStandalone = 
      window.matchMedia("(display-mode: standalone)").matches || 
      (navigator as any).standalone === true;

    if (isStandalone) return;

    // 2. Check dismissal in sessionStorage (disabled to keep banner always coming in)
    // const isDismissed = sessionStorage.getItem("pwa-prompt-dismissed");
    // if (isDismissed === "true") return;

    // 3. Detect iOS
    const ua = navigator.userAgent.toLowerCase();
    const isIOSDevice = /iphone|ipad|ipod/.test(ua);
    setIsIOS(isIOSDevice);

    // 4. Capture beforeinstallprompt for Android/Chrome
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      // Automatically trigger visible state after a short delay
      triggerVisible();
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    // Track when the app is successfully installed to hide prompts
    const handleAppInstalled = () => {
      setIsVisible(false);
      // sessionStorage.setItem("pwa-prompt-dismissed", "true");
    };
    window.addEventListener("appinstalled", handleAppInstalled);

    // 5. Trigger visible state after 4 seconds OR scroll event
    let timer: NodeJS.Timeout;
    
    const triggerVisible = () => {
      const schedule = () => setIsVisible(true);
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(schedule, { timeout: 8000 });
      } else {
        timer = setTimeout(schedule, 6000);
      }
    };

    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
        window.removeEventListener("scroll", handleScroll);
      }
    };

    // If iOS (which doesn't fire beforeinstallprompt), we still want to show the prompt
    if (isIOSDevice) {
      triggerVisible();
    } else {
      // For other platforms, check scroll anyway in case beforeinstallprompt already fired
      window.addEventListener("scroll", handleScroll);
    }

    return () => {
      clearTimeout(timer);
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    // sessionStorage.setItem("pwa-prompt-dismissed", "true");
  };

  const handleInstallAndroid = async () => {
    if (!deferredPrompt) return;
    
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === "accepted") {
      console.log("User accepted the install prompt");
      setIsVisible(false);
      // sessionStorage.setItem("pwa-prompt-dismissed", "true");
    }
    setDeferredPrompt(null);
  };

  // Do not render if not mobile width (md is 768px in Tailwind)
  // We can handle responsiveness via Tailwind classes: hidden md:hidden block
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -50, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="fixed top-[92px] inset-x-3 z-[58] md:hidden"
        >
          <div className="w-full bg-white/95 border border-black/8 rounded-full px-4 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.08)] backdrop-blur-xl flex items-center justify-between gap-2.5">
            {/* Logo/Icon and Text */}
            <div className="flex items-center gap-2 min-w-0">
              <span className="flex h-1.5 w-1.5 rounded-full bg-[#007CBA] animate-pulse shrink-0" />
              <p className="text-[11px] font-semibold text-black truncate font-sans tracking-wide">
                Download the PSS 2027 APP
              </p>
            </div>

            {/* CTA Action & Close Button */}
            <div className="flex items-center gap-2 shrink-0">
              {isIOS ? (
                <Link
                  href={Path.iosGuide}
                  onClick={handleDismiss}
                  className="text-[10px] font-bold text-white bg-gradient-to-r from-[#007CBA] to-[#0A2947] px-3 py-1 rounded-full hover:brightness-110 transition-all font-sans cursor-pointer whitespace-nowrap"
                >
                  Download Now
                </Link>
              ) : (
                <button
                  onClick={handleInstallAndroid}
                  disabled={!deferredPrompt}
                  className="text-[10px] font-bold text-white bg-gradient-to-r from-[#007CBA] to-[#0A2947] px-3 py-1 rounded-full hover:brightness-110 transition-all font-sans disabled:opacity-50 whitespace-nowrap cursor-pointer"
                >
                  Download Now
                </button>
              )}

              {/* Dismiss Cross */}
              <button
                onClick={handleDismiss}
                className="p-1 rounded-full hover:bg-black/5 text-black/60 transition-colors"
                aria-label="Dismiss"
              >
                <IconX size={13} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
