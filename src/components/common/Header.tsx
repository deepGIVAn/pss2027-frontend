"use client";

import { useCallback, useContext, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LenisContext } from "./LenisProvider";
import PillButton from "./PillButton";
import Button from "./Button";

const SCROLL_THRESHOLD_PX = 5;

const navItems = [
  { label: "HOME", href: "#hero" },
  { label: "ABOUT", href: "#about" },
  { label: "AGENDA", href: "#agenda" },
  { label: "SPEAKERS", href: "#speakers" },
  { label: "TICKETS", href: "#tickets" },
  { label: "BOOK LAUNCH", href: "#book-launch" },
  { label: "SPONSERS", href: "#sponsors" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lenis = useContext(LenisContext);

  useEffect(() => {
    const updateScrolled = () => {
      const y = lenis ? lenis.scroll : window.scrollY;
      setScrolled(y >= SCROLL_THRESHOLD_PX);
    };

    updateScrolled();

    if (lenis) {
      const unsub = lenis.on("scroll", updateScrolled);
      return () => unsub();
    }

    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, [lenis]);

  const scrollTo = useCallback(
    (target: string) => {
      setMobileOpen(false);

      if (lenis) {
        // Lenis accepts selector / element / number.
        // If selector isn't found, it will no-op; we fall back below.
        try {
          lenis.scrollTo(target);
          return;
        } catch {
          // fallback below
        }
      }

      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    },
    [lenis]
  );

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-black/10 bg-white/95 backdrop-blur-xl shadow-sm"
            // : "border-transparent bg-transparent shadow-none"
            : "border-black/10 bg-white/95 backdrop-blur-xl shadow-sm"
        }`}
      >
        <div className="w-full px-6 flex items-center justify-between h-18">
          <button
            onClick={() => scrollTo("#hero")}
            className="flex items-center gap-3 font-semibold text-sm tracking-[0.1em] text-black"
            aria-label="Go to top"
          >
            <Image
              src="/images/logo.png"
              alt="PSS 2027"
              width={120}
              height={40}
              unoptimized={true}
              priority
              className="h-13 w-auto"
            />
          </button>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollTo(item.href)}
                className="group relative text-xs font-normal tracking-wide text-black/80 hover:text-black transition-colors"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-full h-px bg-black origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-250" />
              </button>
            ))}
          </div>

          <div className="hidden md:block">
            <Button
              onClick={() => scrollTo("#inquiry")}
              size="md"
              variant="primary"
              className="px-8 uppercase font-normal text-xs"
            >
              Login
            </Button>
          </div>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <span
              className={`block w-5 h-px bg-black transition-transform duration-300 ${
                mobileOpen ? "rotate-45 translate-y-[3.5px]" : ""
              }`}
            />
            <span
              className={`block w-5 h-px bg-black transition-opacity duration-300 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-5 h-px bg-black transition-transform duration-300 ${
                mobileOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center gap-8 animate-in fade-in duration-300">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-2xl font-light tracking-wide text-black"
            >
              {item.label}
            </Link>
          ))}
          <PillButton onClick={() => scrollTo("#inquiry")} className="mt-4">
            Register Interest
          </PillButton>
        </div>
      )}
    </>
  );
}
