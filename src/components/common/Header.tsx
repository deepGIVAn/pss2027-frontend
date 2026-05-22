"use client";

import { useCallback, useContext, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LenisContext } from "./LenisProvider";
import PillButton from "./PillButton";
import Button from "./Button";
import TicketsNavLink from "./TicketsNavLink";

const SCROLL_THRESHOLD_PX = 5;

const navItems = [
  { label: "HOME", href: "#hero" },
  { label: "ABOUT", href: "#about" },
  { label: "AGENDA", href: "#agenda" },
  { label: "SPEAKERS", href: "#speakers" },
  { label: "TICKETS", href: "#tickets" },
  { label: "BOOK LAUNCH", href: "#book-launch" },
  { label: "SPONSERS", href: "#sponsors" },
  { label: "DELEGATES", href: "#delegates" },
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
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-4 sm:pt-4 md:px-6 md:pt-4">
        <nav
          className={`pointer-events-auto flex w-full max-w-[1440px] items-center rounded-2xl border transition-all duration-300 sm:rounded-full ${
            scrolled
              ? "border-black/12 bg-white/95 shadow-[0_12px_40px_rgba(0,0,0,0.12)] backdrop-blur-xl"
              : "border-black/8 bg-white/90 shadow-[0_8px_32px_rgba(0,0,0,0.08)] backdrop-blur-xl"
          }`}
        >
          <div className="flex h-18 w-full items-center justify-between px-4 sm:px-5 md:px-6">
            <button
              onClick={() => scrollTo("#hero")}
              className="flex items-center gap-3 font-semibold text-sm tracking-[0.1em] text-black"
              aria-label="Go to top"
            >
              <Image
                src="/images/logo.png"
                alt="PSS 2027"
                width={180}
                height={60}
                unoptimized={true}
                priority
                className="h-16 w-auto"
              />
            </button>

            <div className="hidden items-center gap-8 md:flex">
              {navItems.map((item) =>
                item.label === "TICKETS" ? (
                  <TicketsNavLink
                    key={item.label}
                    onClick={() => scrollTo(item.href)}
                  />
                ) : (
                  <button
                    key={item.label}
                    onClick={() => scrollTo(item.href)}
                    className="group relative text-[13px] font-medium tracking-wide text-black/80 transition-colors hover:text-black"
                  >
                    {item.label}
                    <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-black transition-transform duration-250 group-hover:scale-x-100" />
                  </button>
                )
              )}
            </div>

            <div className="hidden md:block">
              <Button
                onClick={() => scrollTo("#inquiry")}
                size="md"
                variant="primary"
                className="px-8 text-[13px] font-normal uppercase"
              >
                Login
              </Button>
            </div>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="flex flex-col gap-1.5 p-2 md:hidden"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <span
                className={`block h-px w-5 bg-black transition-transform duration-300 ${
                  mobileOpen ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px w-5 bg-black transition-opacity duration-300 ${
                  mobileOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-px w-5 bg-black transition-transform duration-300 ${
                  mobileOpen ? "-translate-y-[3.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </nav>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center gap-8 animate-in fade-in duration-300">
          {navItems.map((item) =>
            item.label === "TICKETS" ? (
              <TicketsNavLink
                key={item.label}
                variant="mobile"
                onClick={() => scrollTo(item.href)}
              />
            ) : (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-2xl font-light tracking-wide text-black"
              >
                {item.label}
              </Link>
            )
          )}
          <PillButton onClick={() => scrollTo("#inquiry")} className="mt-4">
            Register Interest
          </PillButton>
        </div>
      )}
    </>
  );
}
