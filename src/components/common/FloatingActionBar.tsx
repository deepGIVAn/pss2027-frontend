"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface FloatingActionBarProps {
  showBar: boolean;
  scrollTo?: (target: string) => void;
}

const SPEAKER_AUTOPLAY_THUMBS = [
  { src: "/images/shiv-khera-float-v2.webp", alt: "Shiv Khera", className: "object-cover object-center" },
  { src: "/images/maria_franzoni.avif", alt: "Maria Franzoni", className: "object-cover object-top" },
  { src: "/images/nick3.webp", alt: "Nick Jonsson", className: "object-cover object-[53%_top]" },
  { src: "/images/ilja-grzeskowitz.png", alt: "Ilja Grzeskowitz", className: "object-cover object-[center_22%]" },
  { src: "/images/jonathan-low.webp", alt: "Jonathan Low", className: "object-cover object-[center_16%]" },
  { src: "/images/neerja-singh.webp", alt: "Neerja Singh", className: "object-cover object-[center_12%]" },
  { src: "/images/dr-huzaifa-khorakiwala.webp", alt: "Dr. Huzaifa Khorakiwala", className: "object-cover object-[center_12%] scale-[1.08] origin-center" },
  { src: "/images/taryn-lee.webp", alt: "Taryn-Lee Kearney", className: "object-cover object-[center_12%] scale-[1.08] origin-center" },
  { src: "/images/anuj-sawhney.webp", alt: "Anuj Sawhney", className: "object-cover object-[center_12%]" },
  { src: "/images/aastha-tatia.webp", alt: "Aastha Tatia", className: "object-cover object-[center_12%]" },
  { src: "/images/vijay-sheshadri.webp", alt: "Vijay Sheshadri", className: "object-cover object-[center_12%]" },
  { src: "/images/andrew-chow.webp", alt: "Andrew Chow CSP, MBA", className: "object-cover object-[center_12%]" },
  { src: "/images/harriet-russel.webp", alt: "Harriet L. Russell, M.S.", className: "object-cover object-[center_12%]" },
  { src: "/images/john-v-jayakumar.webp", alt: "John V Jayakumar", className: "object-cover object-[center_12%]" },
  { src: "/images/ridha.webp", alt: "Ridha Al Ayad", className: "object-cover object-[center_12%]" },
  { src: "/images/shridhar.webp", alt: "Shridhar Sampath", className: "object-cover object-[center_12%]" },
];

export default function FloatingActionBar({
  showBar,
}: FloatingActionBarProps) {
  const [speakerIndex, setSpeakerIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSpeakerIndex((prev) => (prev + 1) % SPEAKER_AUTOPLAY_THUMBS.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  const handleSpeakerClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (typeof window !== "undefined" && window.location.pathname === "/") {
      const el = document.getElementById("speakers");
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div className="hidden md:block">
      <AnimatePresence>
        {showBar && (
          <motion.div
            initial={{ y: 100, x: "-50%", opacity: 0 }}
            animate={{ y: 0, x: "-50%", opacity: 1 }}
            exit={{ y: 100, x: "-50%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
            className="fixed bottom-6 left-1/2 z-50 flex items-center gap-2 sm:gap-3 p-2 bg-white/80 backdrop-blur-2xl border border-white/40 rounded-full shadow-[0_12px_40px_rgba(10,41,71,0.12)] w-auto max-w-[95vw] justify-center sm:justify-start"
          >
            {/* Tickets Link */}
            <Link
              href="/tickets"
              className="flex items-center gap-2 sm:gap-2.5 bg-[#0A2947] hover:bg-[#12365A] active:scale-[0.98] transition-all text-white rounded-full py-1.5 pl-2 pr-3.5 sm:py-2.5 sm:pl-2.5 sm:pr-5 cursor-pointer group shrink-0"
            >
              <Image
                src="/images/tickets.webp"
                alt="Tickets"
                width={64}
                height={64}
                sizes="64px"
                loading="lazy"
                className="object-cover transition-transform duration-300 group-hover:scale-105 h-8 w-auto"
              />
              <div className="flex flex-col text-left justify-center min-w-0">
                <span className="font-normal text-[11px] sm:text-[16px] leading-tight uppercase">
                  Tickets
                </span>
              </div>
            </Link>

            {/* Delegates Link */}
            <Link
              href="/delegates"
              className="flex items-center gap-2 sm:gap-2.5 bg-[#0A2947] hover:bg-[#12365A] active:scale-[0.98] transition-all text-white rounded-full py-1.5 pl-2 pr-3.5 sm:py-2.5 sm:pl-2.5 sm:pr-5 cursor-pointer group shrink-0"
            >
              <Image
                src="/images/delegates.webp"
                alt="Delegates"
                width={64}
                height={64}
                sizes="64px"
                loading="lazy"
                className="object-cover transition-transform duration-300 group-hover:scale-105 h-8 w-auto"
              />
              <div className="flex flex-col text-left justify-center min-w-0">
                <span className="font-normal text-[11px] sm:text-[16px] leading-tight uppercase">
                  Delegates
                </span>
              </div>
            </Link>

            {/* Speakers Link with Autoplay Circular Thumbnail and NEW Badge */}
            <Link
              href="/#speakers"
              onClick={handleSpeakerClick}
              className="relative flex items-center gap-2 sm:gap-2.5 bg-[#0A2947] hover:bg-[#12365A] active:scale-[0.98] transition-all text-white rounded-full py-1.5 pl-2 pr-3.5 sm:py-2.5 sm:pl-2 sm:pr-5 cursor-pointer group shrink-0"
            >
              <div className="relative w-8 h-8 rounded-full overflow-hidden shrink-0 ring-1 ring-white/25 bg-black/60 shadow-inner">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={speakerIndex}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.15 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={SPEAKER_AUTOPLAY_THUMBS[speakerIndex].src}
                      alt={SPEAKER_AUTOPLAY_THUMBS[speakerIndex].alt}
                      fill
                      sizes="32px"
                      unoptimized
                      className={
                        SPEAKER_AUTOPLAY_THUMBS[speakerIndex].className ||
                        "object-cover object-top"
                      }
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex items-center gap-1.5 min-w-0">
                <span className="font-normal text-[11px] sm:text-[16px] leading-tight uppercase">
                  Speakers
                </span>
                <span className="inline-flex items-center justify-center px-1.5 py-1 text-[9px] sm:text-[10px] font-bold bg-[#CEAC44] text-black rounded-full uppercase leading-none tracking-wider shadow-sm animate-pulse">
                  NEW
                </span>
              </div>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
