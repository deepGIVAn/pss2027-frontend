"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IconCookie } from "@tabler/icons-react";

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check local storage for consent selection
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      // Delay presentation slightly for a premium loading effect
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("cookie-consent", "declined");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.95 }}
          transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
          className="fixed bottom-6 right-6 z-[100] max-w-sm w-[calc(100vw-48px)] bg-white/95 backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-5 shadow-[0_20px_50px_rgba(0,0,0,0.12)] flex flex-col gap-4 text-black"
        >
          {/* Header & Icon */}
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-neutral-100 text-[#007CBA]">
              <IconCookie className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-[15px] tracking-wide uppercase text-neutral-900">
                Cookie Notice
              </h3>
            </div>
          </div>

          {/* Description */}
          <p className="text-xs text-neutral-600 leading-relaxed font-normal">
            We use cookies to analyze site traffic, optimize user experiences, and support summit registrations. Choosing "Decline" won't disrupt your access.
          </p>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 mt-1">
            <button
              onClick={handleDecline}
              className="flex-1 py-2 rounded-lg border border-neutral-200 hover:bg-neutral-50 transition-colors text-xs font-semibold uppercase tracking-wider cursor-pointer text-center text-neutral-700"
            >
              Decline
            </button>
            <button
              onClick={handleAccept}
              className="flex-1 py-2 rounded-lg bg-[#007CBA] hover:bg-[#006ca3] text-white transition-colors text-xs font-semibold uppercase tracking-wider cursor-pointer text-center"
            >
              Accept All
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
