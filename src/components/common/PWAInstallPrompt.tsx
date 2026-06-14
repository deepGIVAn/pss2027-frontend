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

    // 2. Check dismissal in sessionStorage
    const isDismissed = sessionStorage.getItem("pwa-prompt-dismissed");
    if (isDismissed === "true") return;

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
      sessionStorage.setItem("pwa-prompt-dismissed", "true");
    };
    window.addEventListener("appinstalled", handleAppInstalled);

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
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    sessionStorage.setItem("pwa-prompt-dismissed", "true");
  };

  const handleInstallAndroid = async () => {
    if (!deferredPrompt) return;
    
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === "accepted") {
      console.log("User accepted the install prompt");
      setIsVisible(false);
      sessionStorage.setItem("pwa-prompt-dismissed", "true");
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
            className="w-full max-w-md bg-white text-black rounded-3xl p-6 shadow-[0_20px_50px_rgba(0,124,186,0.18)] border border-black/8 backdrop-blur-md relative"
          >
            {/* Close Button */}
            <button
              onClick={handleDismiss}
              className="absolute top-4 right-4 p-2 rounded-full bg-black/5 hover:bg-black/10 text-black/70 transition-colors"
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
                <h3 className="font-unbounded text-base font-semibold tracking-tight text-black">
                  Install PSS 2027 App
                </h3>
                <p className="text-xs text-black/60 font-sans">Professional Speakers Summit</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-black/80 leading-relaxed mb-6 font-sans">
              Add PSS 2027 to your home screen for instant access, smooth performance, and offline compatibility.
            </p>

            {/* Conditional Platform Actions */}
            {isIOS ? (
              /* iOS Steps Guide */
              <div className="space-y-4">
                <div className="space-y-4 bg-black/5 rounded-2xl p-4 border border-black/5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#007CBA]/20 text-[#007CBA] font-bold text-xs font-unbounded">
                      1
                    </div>
                    <p className="text-xs text-black/80 leading-5 font-sans">
                      Tap the <span className="inline-flex items-center align-middle mx-1 p-1 bg-black/5 rounded font-sans font-semibold"><IconShare size={14} className="text-[#007CBA] mr-0.5" /> Share</span> button in Safari OR the <span className="inline-flex items-center align-middle mx-1 p-1 bg-black/5 rounded font-sans font-semibold"><IconDots size={14} className="text-[#007CBA] mr-0.5" /> 3-dots</span> menu in Chrome/Firefox.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#007CBA]/20 text-[#007CBA] font-bold text-xs font-unbounded">
                      2
                    </div>
                    <p className="text-xs text-black/80 leading-5 font-sans">
                      Scroll down and select <span className="inline-flex items-center align-middle mx-1 p-1 bg-black/5 rounded font-sans font-semibold"><IconPlus size={14} className="text-[#007CBA] mr-0.5" /> Add to Home Screen</span>.
                    </p>
                  </div>
                </div>
                
                <div className="pt-2">
                  <Link
                    href={Path.download}
                    onClick={handleDismiss}
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#007CBA] to-[#0A2947] hover:brightness-110 shadow-md shadow-[#007CBA]/20 text-xs font-bold flex items-center justify-center gap-1.5 transition-all text-white font-sans text-center cursor-pointer"
                  >
                    Need help? View Visual Installation Guide →
                  </Link>
                </div>
              </div>
            ) : (
              /* Android/Chrome Action Button */
              <div className="flex gap-3">
                <button
                  onClick={handleDismiss}
                  className="flex-1 py-3 px-4 rounded-xl border border-black/15 text-xs font-semibold hover:bg-black/5 transition-all text-black/70 font-sans"
                >
                  Not Now
                </button>
                <button
                  onClick={handleInstallAndroid}
                  disabled={!deferredPrompt}
                  className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#007CBA] to-[#0A2947] hover:brightness-110 shadow-md shadow-[#007CBA]/20 text-xs font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-50 text-white font-sans"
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
