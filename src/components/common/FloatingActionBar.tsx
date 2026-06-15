"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface FloatingActionBarProps {
  showBar: boolean;
  scrollTo: (target: string) => void;
}

export default function FloatingActionBar({
  showBar,
  scrollTo,
}: FloatingActionBarProps) {
  return (
    <div className="hidden md:block">
      <AnimatePresence>
        {showBar && (
          <motion.div
            initial={{ y: 100, x: "-50%", opacity: 0 }}
            animate={{ y: 0, x: "-50%", opacity: 1 }}
            exit={{ y: 100, x: "-50%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
            className="fixed bottom-6 left-1/2 z-50 flex items-center gap-2 sm:gap-3 p-2 bg-white/80 backdrop-blur-2xl border border-white/40 rounded-full shadow-[0_12px_40px_rgba(10,41,71,0.12)] w-[calc(100%-24px)] sm:w-auto max-w-[480px] justify-between sm:justify-start"
          >
            {/* Tickets Button */}
            <button
              onClick={() => scrollTo("#tickets")}
              className="flex items-center gap-2 sm:gap-2.5 bg-[#0A2947] hover:bg-[#12365A] active:scale-[0.98] transition-all text-white rounded-full py-1.5 pl-2 pr-3.5 sm:py-2.5 sm:pl-2.5 sm:pr-5 cursor-pointer group flex-1 sm:flex-initial"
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
            </button>

            {/* Delegates Button */}
            <button
              onClick={() => scrollTo("")}
              className="flex items-center gap-2 sm:gap-2.5 bg-[#0A2947] hover:bg-[#12365A] active:scale-[0.98] transition-all text-white rounded-full py-1.5 pl-2 pr-3.5 sm:py-2.5 sm:pl-2.5 sm:pr-5 cursor-pointer group flex-1 sm:flex-initial"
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
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
