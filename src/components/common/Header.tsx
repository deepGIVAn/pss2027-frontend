"use client";

import { useContext, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LenisContext } from "./LenisContext";
import SweepNavLink from "./SweepNavLink";
import { motion, AnimatePresence } from "framer-motion";

import { Path } from "@/src/lib/path";

const SCROLL_THRESHOLD_PX = 5;

const navItems = [
  { label: "HOME", href: Path.home },
  { label: "ABOUT", href: Path.about },
  { label: "AGENDA", href: Path.agenda },
  { label: "SPEAKERS", href: Path.speakers },
  { label: "TICKETS", href: Path.tickets },
  { label: "SPONSORS", href: Path.sponsors },
  { label: "DOWNLOAD", href: Path.download },
  { label: "DELEGATES", href: Path.delegates },
];

const dropdownItems = [
  { label: "ACCOMMODATION", href: Path.accommodation },
  { label: "CALL FOR SPEAKERS", href: Path.callForSpeakers },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const scrolledRef = useRef(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const lenis = useContext(LenisContext);

  useEffect(() => {
    let rafId: number | null = null;

    const updateScrolled = () => {
      rafId = null;
      const y = lenis ? lenis.scroll : window.scrollY;
      const next = y >= SCROLL_THRESHOLD_PX;
      if (next !== scrolledRef.current) {
        scrolledRef.current = next;
        setScrolled(next);
      }
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateScrolled);
      }
    };

    updateScrolled();

    if (lenis) {
      const unsub = lenis.on("scroll", scheduleUpdate);
      return () => {
        unsub();
        if (rafId !== null) cancelAnimationFrame(rafId);
      };
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [lenis]);

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] flex justify-center px-3 pt-3 sm:px-4 sm:pt-4 md:px-6 md:pt-4">
        <nav
          className={`pointer-events-auto flex w-full max-w-[1440px] items-center rounded-full border transition-all duration-300 sm:rounded-full ${
            scrolled
              ? "border-black/12 bg-white/95  shadow-[0_12px_40px_rgba(0,0,0,0.12)] backdrop-blur-xl"
              : "border-black/8 bg-white/90 shadow-[0_8px_32px_rgba(0,0,0,0.08)] backdrop-blur-xl"
          }`}
        >
          <div className="flex h-18 w-full items-center justify-between px-4 sm:px-5 md:px-6">
            <Link
              href={Path.home}
              className="flex shrink-0 items-center gap-3 font-semibold text-sm tracking-[0.1em] text-black"
              aria-label="Go to top"
            >
              <Image
                src="/images/logo.png"
                alt="PSS 2027"
                width={1483}
                height={813}
                unoptimized={true}
                priority
                className="h-10 sm:h-12 lg:h-14 xl:h-16 w-auto object-contain transition-all duration-300"
              />
            </Link>

            <div className="hidden items-center lg:flex lg:gap-3 xl:gap-6 2xl:gap-8">
              {navItems.map((item) =>
                item.label === "TICKETS" || item.label === "DOWNLOAD" ? (
                  <SweepNavLink
                    key={item.label}
                    label={item.label}
                    href={item.href}
                    className="text-[11px] xl:text-[13px]"
                  />
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group relative text-[11px] xl:text-[13px] font-medium tracking-wide text-black/80 transition-colors hover:text-black shrink-0"
                  >
                    {item.label}
                    <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-black transition-transform duration-250 group-hover:scale-x-100" />
                  </Link>
                )
              )}

              {/* RESOURCES dropdown */}
              <div className="group relative py-2 shrink-0">
                <button className="flex items-center gap-1 text-[11px] xl:text-[13px] font-medium tracking-wide text-black/80 transition-colors hover:text-black focus:outline-none cursor-pointer">
                  RESOURCES
                  <svg
                    className="h-3 w-3 transition-transform duration-200 group-hover:rotate-180"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                <div className="pointer-events-none absolute left-1/2 top-full z-50 w-48 -translate-x-1/2 translate-y-2 rounded-xl border border-black/8 bg-white p-1.5 opacity-0 shadow-[0_12px_32px_rgba(0,0,0,0.12)] backdrop-blur-xl transition-all duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
                  {dropdownItems.map((subItem) => (
                    <Link
                      key={subItem.label}
                      href={subItem.href}
                      className="block rounded-lg px-4 py-2.5 text-[12px] font-medium tracking-wide text-black/70 transition-colors hover:bg-black/5 hover:text-black"
                    >
                      {subItem.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="hidden lg:block shrink-0">
              <Link
                href={Path.login}
                className="group inline-flex items-center justify-center rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 bg-blue-primary text-white hover:brightness-95 focus-visible:ring-[var(--blue-primary)] lg:h-9 xl:h-10 px-5 xl:px-8 text-[11px] xl:text-[13px] font-normal uppercase"
              >
                <span className="relative inline-flex overflow-hidden">
                  <span className="translate-y-0 skew-y-0 transition ease-in-out duration-500 group-hover:translate-y-[-200%] group-hover:skew-y-6">
                    Login
                  </span>
                  <span className="absolute translate-y-[200%] skew-y-6 transition ease-in-out duration-500 group-hover:translate-y-0 group-hover:skew-y-0">
                    Login
                  </span>
                </span>
              </Link>
            </div>

            <button
              onClick={() => {
                setMobileOpen((v) => !v);
                setResourcesOpen(false);
              }}
              className="flex flex-col gap-1.5 p-2 lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <span
                className={`block h-px w-5 bg-black transition-transform duration-300 ${
                  mobileOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px w-5 bg-black transition-opacity duration-300 ${
                  mobileOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-px w-5 bg-black transition-transform duration-300 ${
                  mobileOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[55] bg-white flex flex-col pt-32 pb-10 px-6 overflow-y-auto"
          >
            <div className="flex flex-col items-center gap-5 w-full max-w-sm mx-auto">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                  className="w-full text-center"
                >
                  {item.label === "TICKETS" || item.label === "DOWNLOAD" ? (
                    <SweepNavLink
                      variant="mobile"
                      label={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                    />
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="inline-block text-[18px] font-medium tracking-wider text-black/80 hover:text-black py-1.5 transition-colors"
                    >
                      {item.label}
                    </Link>
                  )}
                </motion.div>
              ))}

              {/* Mobile RESOURCES Accordion */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: navItems.length * 0.04 }}
                className="w-full flex flex-col items-center"
              >
                <button
                  onClick={() => setResourcesOpen((v) => !v)}
                  className="flex items-center gap-2 text-[18px] font-medium tracking-wider text-black/80 hover:text-black py-1.5 focus:outline-none cursor-pointer"
                >
                  RESOURCES
                  <svg
                    className={`h-4 w-4 transition-transform duration-300 ${resourcesOpen ? "rotate-180" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    resourcesOpen ? "grid-rows-[1fr] opacity-100 mt-2 mb-2" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden flex flex-col items-center gap-2.5">
                    {dropdownItems.map((subItem) => (
                      <Link
                        key={subItem.label}
                        href={subItem.href}
                        onClick={() => setMobileOpen(false)}
                        className="text-[16px] font-medium tracking-wide text-black/55 hover:text-black transition-colors"
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: (navItems.length + 1) * 0.04 }}
                className="w-full flex justify-center pt-4"
              >
                <Link
                  href={Path.login}
                  onClick={() => setMobileOpen(false)}
                  className="w-full max-w-[200px] inline-flex items-center justify-center rounded-full font-semibold transition-colors focus-visible:outline-none bg-blue-primary text-white hover:brightness-95 h-11 text-xs tracking-wider uppercase"
                >
                  Login
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
