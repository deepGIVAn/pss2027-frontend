"use client";

import { useEffect, useState } from "react";
import { IconCookie } from "@tabler/icons-react";

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        const consent = localStorage.getItem("cookie-consent");
        if (consent) return;
      }
    } catch (e) {
      console.warn("localStorage check failed in CookieConsent:", e);
    }

    const show = () => setIsVisible(true);

    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(show, { timeout: 5000 });
      return () => window.cancelIdleCallback(id);
    }

    const timer = setTimeout(show, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleAccept = () => {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        localStorage.setItem("cookie-consent", "accepted");
      }
    } catch (e) {
      console.warn("Failed to save cookie consent:", e);
    }
    setIsVisible(false);
  };

  const handleDecline = () => {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        localStorage.setItem("cookie-consent", "declined");
      }
    } catch (e) {
      console.warn("Failed to save cookie decline:", e);
    }
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[100] max-w-sm w-[calc(100vw-48px)] bg-white md:bg-white/95 md:backdrop-blur-xl border border-neutral-200/50 rounded-2xl p-5 shadow-[0_20px_50px_rgba(0,0,0,0.12)] flex flex-col gap-4 text-black animate-hero-fade-in">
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

      <p className="text-xs text-neutral-600 leading-relaxed font-normal">
        We use cookies to analyze site traffic, optimize user experiences, and support summit registrations. Choosing &quot;Decline&quot; won&apos;t disrupt your access.
      </p>

      <div className="flex items-center gap-2 mt-1">
        <button
          type="button"
          onClick={handleDecline}
          className="flex-1 py-2 rounded-lg border border-neutral-200 hover:bg-neutral-50 transition-colors text-xs font-semibold uppercase tracking-wider cursor-pointer text-center text-neutral-700"
        >
          Decline
        </button>
        <button
          type="button"
          onClick={handleAccept}
          className="flex-1 py-2 rounded-lg bg-[#007CBA] hover:bg-[#006ca3] text-white transition-colors text-xs font-semibold uppercase tracking-wider cursor-pointer text-center"
        >
          Accept All
        </button>
      </div>
    </div>
  );
}
