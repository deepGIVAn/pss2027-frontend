"use client";

import { useEffect } from "react";

export default function PWARegister() {
  useEffect(() => {
    // Disable service worker in development to avoid caching headaches
    if (process.env.NODE_ENV === "development") {
      // Unregister any active service workers in development to clear stale states
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.getRegistrations().then((registrations) => {
          for (const registration of registrations) {
            registration.unregister().then((success) => {
              if (success) console.log("Dev Mode: Unregistered service worker");
            });
          }
        });
      }
      return;
    }

    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker
          .register("/sw.js")
          .then((registration) => {
            console.log("PWA Service Worker registered successfully:", registration.scope);
          })
          .catch((error) => {
            console.error("PWA Service Worker registration failed:", error);
          });
      });
    }
  }, []);

  return null;
}
