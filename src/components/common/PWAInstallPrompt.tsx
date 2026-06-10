"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IconShare, IconPlus, IconX, IconDownload, IconDeviceMobile } from "@tabler/icons-react";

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

    // 2. Check dismissal cookie/localStorage (lockout for 7 days)
    const dismissalTime = localStorage.getItem("pwa-prompt-dismissed");
    if (dismissalTime) {
      const now = new Date().getTime();
      const sevenDays = 7 * 24 * 60 * 60 * 1000;
      if (now - parseInt(dismissalTime, 10) < sevenDays) {
        return;
      }
    }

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

    // 5. Trigger visible state after 4 seconds OR scroll event
    let timer: NodeJS.Timeout;
    
    const triggerVisible = () => {
      timer = setTimeout(() => {
        setIsVisible(true);
      }, 4000);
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
    };
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem("pwa-prompt-dismissed", new Date().getTime().toString());
  };

  const handleInstallAndroid = async () => {
    if (!deferredPrompt) return;
    
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === "accepted") {
      console.log("User accepted the install prompt");
      setIsVisible(false);
    }
    setDeferredPrompt(null);
  };

  // Do not render if not mobile width (md is 768px in Tailwind)
  // We can handle responsiveness via Tailwind classes: hidden md:hidden block
  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-x-0 bottom-0 z-50 flex justify-center p-4 pb-6 md:hidden">
          {/* Backdrop Overlay with light blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-xs -z-10"
            onClick={handleDismiss}
          />

          {/* Premium Bottom Sheet */}
          <motion.div
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="w-full max-w-md bg-black-primary/95 text-white rounded-3xl p-6 shadow-[0_20px_50px_rgba(0,124,186,0.3)] border border-white/10 backdrop-blur-md relative"
          >
            {/* Close Button */}
            <button
              onClick={handleDismiss}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 transition-colors"
              aria-label="Close"
            >
              <IconX size={18} />
            </button>

            {/* Header: Icon & Title */}
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-2xl bg-gradient-to-tr from-[#007CBA] to-[#0A2947] shadow-lg shadow-[#007CBA]/20">
                <IconDeviceMobile size={28} className="text-white animate-pulse" />
              </div>
              <div>
                <h3 className="font-unbounded text-base font-bold tracking-tight text-white">
                  Install PSS 2027 App
                </h3>
                <p className="text-xs text-white/60">Professional Speakers Summit</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-white/80 leading-relaxed mb-6 font-sans">
              Add PSS 2027 to your home screen for instant access, smooth performance, and offline compatibility.
            </p>

            {/* Conditional Platform Actions */}
            {isIOS ? (
              /* iOS Steps Guide */
              <div className="space-y-4 bg-white/5 rounded-2xl p-4 border border-white/5">
                <div className="flex items-start gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#007CBA]/20 text-[#007CBA] font-bold text-xs">
                    1
                  </div>
                  <p className="text-xs text-white/80 leading-5">
                    Tap the <span className="inline-flex items-center align-middle mx-1 p-1 bg-white/10 rounded"><IconShare size={14} className="text-[#007CBA]" /> Share</span> button in Safari's toolbar.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#007CBA]/20 text-[#007CBA] font-bold text-xs">
                    2
                  </div>
                  <p className="text-xs text-white/80 leading-5">
                    Scroll down and select <span className="inline-flex items-center align-middle mx-1 p-1 bg-white/10 rounded"><IconPlus size={14} className="text-[#007CBA]" /> Add to Home Screen</span>.
                  </p>
                </div>
              </div>
            ) : (
              /* Android/Chrome Action Button */
              <div className="flex gap-3">
                <button
                  onClick={handleDismiss}
                  className="flex-1 py-3 px-4 rounded-xl border border-white/20 text-xs font-semibold hover:bg-white/5 transition-all text-white/80"
                >
                  Not Now
                </button>
                <button
                  onClick={handleInstallAndroid}
                  disabled={!deferredPrompt}
                  className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#007CBA] to-[#0A2947] hover:brightness-110 shadow-md shadow-[#007CBA]/20 text-xs font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-50 text-white"
                >
                  <IconDownload size={16} />
                  Install Now
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
