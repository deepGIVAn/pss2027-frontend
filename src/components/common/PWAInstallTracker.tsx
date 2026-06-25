"use client";

import { useEffect } from "react";
import { registerPWAInstall } from "@/src/lib/api";

function generateUUID(): string {
  // Simple RFC4122 compliant UUID v4 generator
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function getPlatform(): string {
  if (typeof window === "undefined" || !window.navigator) return "unknown";
  
  const ua = window.navigator.userAgent.toLowerCase();
  if (/iphone|ipad|ipod/.test(ua)) {
    return "ios";
  }
  if (/android/.test(ua)) {
    return "android";
  }
  return "desktop";
}

export default function PWAInstallTracker() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    // 1. Get or generate unique device ID
    let deviceId: string | null = null;
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        deviceId = localStorage.getItem("pss_pwa_device_id");
        if (!deviceId) {
          deviceId = generateUUID();
          localStorage.setItem("pss_pwa_device_id", deviceId);
        }
      }
    } catch (e) {
      console.warn("localStorage access failed:", e);
    }

    const platform = getPlatform();

    // Helper to send registration event
    const reportEvent = async (action: "install" | "open_standalone") => {
      try {
        await registerPWAInstall({
          device_id: deviceId || "unknown_device",
          platform,
          action,
        });
        if (typeof window !== "undefined" && window.localStorage) {
          localStorage.setItem("pss_pwa_last_reported_action", action);
        }
      } catch (err) {
        console.error("Failed to register PWA install stats:", err);
      }
    };

    // 2. Check if running in standalone mode (indicating PWA is already installed and opened)
    const isStandalone = 
      window.matchMedia("(display-mode: standalone)").matches || 
      (window.navigator as any).standalone === true;

    let lastReported: string | null = null;
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        lastReported = localStorage.getItem("pss_pwa_last_reported_action");
      }
    } catch (e) {
      console.warn("Failed to get last reported status from localStorage:", e);
    }

    if (isStandalone) {
      // If it is standalone, and we haven't logged it as installed/opened yet, report it.
      if (lastReported !== "install" && lastReported !== "open_standalone") {
        reportEvent("open_standalone");
      }
    }

    // 3. Listen for browser 'appinstalled' event (Chrome/Android/Desktop)
    const handleAppInstalled = () => {
      console.log("PWA installed successfully.");
      reportEvent("install");
    };

    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  return null;
}
