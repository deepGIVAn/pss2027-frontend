"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IconHeartHandshake, IconX, IconDownload } from "@tabler/icons-react";
import Button from "./Button";

interface SponsorButton {
  label: string;
  link: string;
}

interface Sponsor {
  name: string;
  description: string;
  logoUrl: string;
  buttons: SponsorButton[];
}

const sponsorsData: Sponsor[] = [
  {
    name: "FreshMint Studios",
    description:
      "FreshMint Studios is a premium branding and commercial photography studio.",
    logoUrl: "/images/fresh_mint_studios.png",
    buttons: [
      { label: "Download Info", link: "/assets/Intro to FM_PC.pdf" },
    ],
  },
];

export default function SponsorsChatOverlay() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 flex items-center gap-2 bg-[#0A2947] hover:bg-[#12365A] active:scale-[0.98] transition-all text-white rounded-full py-3 px-5 shadow-[0_12px_30px_rgba(10,41,71,0.2)] border border-white/10 cursor-pointer select-none group"
      >
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center justify-center shrink-0"
        >
          {isOpen ? (
            <IconX size={20} className="stroke-[2.5]" />
          ) : (
            <IconHeartHandshake size={20} className="stroke-[1.8] group-hover:scale-110 transition-transform" />
          )}
        </motion.div>
        <span className="font-normal text-[13px] sm:text-sm tracking-wide">
          {isOpen ? "Close" : "Sponsors"}
        </span>
      </button>

      {/* Chat-box Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9, originX: 0, originY: 1 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            style={{ originX: 0, originY: 1 }}
            className="fixed bottom-40 left-4 right-4 sm:right-auto sm:bottom-22 sm:left-6 z-50 w-auto sm:w-[420px] bg-white sm:bg-white/95 sm:backdrop-blur-md border border-gray-200/50 rounded-2xl shadow-[0_20px_50px_rgba(10,41,71,0.15)] flex flex-col overflow-hidden max-h-[70vh] sm:max-h-[540px]"
            data-lenis-prevent
          >
            {/* Overlay Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-gray-50/50">
              <div className="flex items-center gap-2">
                <IconHeartHandshake className="text-[#0A2947] h-5 w-5" />
                <h3 className="font-bold text-[#0A2947] text-[15px] sm:text-base tracking-tight">
                  Summit Sponsors & Partners
                </h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 active:scale-95 transition-all p-1.5 rounded-full cursor-pointer"
              >
                <IconX size={18} className="stroke-[2.5]" />
              </button>
            </div>

            {/* List of Sponsor Cards */}
            <div className="p-4 sm:p-5 overflow-y-auto flex flex-col gap-3 flex-1 no-scrollbar">
              {sponsorsData.map((sponsor, index) => {
                return (
                  <div
                    key={index}
                    className="flex flex-col sm:flex-row items-start gap-4 bg-gray-50/50 hover:bg-gray-50 border border-gray-100/80 rounded-xl p-4 transition-colors shadow-sm"
                  >
                    <div className="w-16 h-16 bg-white border border-gray-100 rounded-none flex items-center justify-center p-1.5 shrink-0 overflow-hidden shadow-inner mt-0.5 self-center sm:self-start">
                      <img
                        src={sponsor.logoUrl}
                        alt={sponsor.name}
                        className="object-contain max-h-full max-w-full rounded-none"
                        loading="lazy"
                      />
                    </div>

                    <div className="flex flex-col min-w-0 flex-1">
                      <h4 className="font-bold text-[15px] text-[#0A2947] leading-snug mb-1">
                        {sponsor.name}
                      </h4>
                      <p className="text-[12px] text-gray-600 font-light leading-relaxed mb-3">
                        {sponsor.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {sponsor.buttons.map((btn, btnIdx) => (
                          <Button
                            key={btnIdx}
                            href={btn.link}
                            download={btn.link.endsWith(".pdf") ? true : undefined}
                            target={btn.link.startsWith("#") ? "_self" : "_blank"}
                            rel="noopener noreferrer"
                            size="sm"
                            icon={btn.link.endsWith(".pdf") ? <IconDownload size={14} /> : undefined}
                            className="bg-[#0A2947] hover:bg-[#0A2947]/90 text-white font-medium text-[12px] px-3.5"
                          >
                            {btn.label}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
