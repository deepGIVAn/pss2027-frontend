"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IconHeartHandshake, IconX } from "@tabler/icons-react";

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
    name: "Prismatic Image Consulting",
    description: "Empowering professionals to project authenticity, confidence, and credibility through customized personal branding and image consulting solutions.",
    logoUrl: "https://in-previewenginepublic.nimbuspop.com/image/BACKSTAGE/2859000007236065?cli-msg=eyJtb2R1bGUiOiJFdmVudEltYWdlUmVzb3VyY2UiLCJ0eXBlIjowLCJwb3J0YWxJZCI6IjYwMDA2NTk2MzY1Iiwic3ViUmVzb3VyY2VJZCI6IjYwMDA2NTk2MzY1IiwiaWQiOiIyODU5MDAwMDA3MjM2MDY1In0=",
    buttons: [
      { label: "Visit Website", link: "https://prismaticimage.com" },
      { label: "Book Consultation", link: "#inquiry" }
    ]
  },
  {
    name: "25X ACADEMY",
    description: "Accelerating career growth and business scale with action-biased masterclasses, strategic coaching, and advanced leadership programs.",
    logoUrl: "https://in-previewenginepublic.nimbuspop.com/image/BACKSTAGE/2859000007236083?cli-msg=eyJtb2R1bGUiOiJFdmVudEltYWdlUmVzb3VyY2UiLCJ0eXBlIjowLCJwb3J0YWxJZCI6IjYwMDA2NTk2MzY1Iiwic3ViUmVzb3VyY2VJZCI6IjYwMDA2NTk2MzY1IiwiaWQiOiIyODU5MDAwMDA3MjM2MDgzIn0=",
    buttons: [
      { label: "Explore Courses", link: "https://25xacademy.com" }
    ]
  },
  {
    name: "The Productive Mindset",
    description: "Unlocking high performance and personal efficiency through science-backed mental models, habit design, and focus training.",
    logoUrl: "https://in-previewenginepublic.nimbuspop.com/image/BACKSTAGE/2859000007089387?cli-msg=eyJtb2R1bGUiOiJFdmVudEltYWdlUmVzb3VyY2UiLCJ0eXBlIjowLCJwb3J0YWxJZCI6IjYwMDA2NTk2MzY1Iiwic3ViUmVzb3VyY2VJZCI6IjYwMDA2NTk2MzY1IiwiaWQiOiIyODU5MDAwMDA3MDg5Mzg3In0=",
    buttons: [
      { label: "Get Free Toolkit", link: "#inquiry" },
      { label: "Read Articles", link: "https://productivemindset.com" }
    ]
  },
  {
    name: "Kropperz Consultants",
    description: "Helping organizations optimize operations, scale talent strategies, and drive sustainable growth with bespoke business consulting.",
    logoUrl: "https://in-previewenginepublic.nimbuspop.com/image/BACKSTAGE/2859000007226022?cli-msg=eyJtb2R1bGUiOiJFdmVudEltYWdlUmVzb3VyY2UiLCJ0eXBlIjowLCJwb3J0YWxJZCI6IjYwMDA2NTk2MzY1Iiwic3ViUmVzb3VyY2VJZCI6IjYwMDA2NTk2MzY1IiwiaWQiOiIyODU5MDAwMDA3MjI2MDIyIn0=",
    buttons: [
      { label: "Our Services", link: "https://kropperz.com" }
    ]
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

            {/* List of Sponsor Cards (Row Layout inside a scrollable body) */}
            <div className="p-8 overflow-y-auto flex flex-col items-center justify-center gap-3 flex-1 no-scrollbar text-center">
              <IconHeartHandshake className="text-gray-300 h-12 w-12 animate-pulse" />
              <p className="text-gray-500 font-medium text-sm">
                Sponsors To Be Announced
              </p>
              {/* Hide for now, keep data intact
              {sponsorsData.map((sponsor, index) => {
                return (
                  <div
                    key={index}
                    className="flex items-start gap-4 bg-gray-50/50 hover:bg-gray-50 border border-gray-100/80 rounded-xl p-3.5 transition-colors shadow-sm"
                  >
                    <div className="w-14 h-14 bg-white border border-gray-100 rounded-lg flex items-center justify-center p-1.5 shrink-0 overflow-hidden shadow-inner mt-0.5">
                      <img
                        src={sponsor.logoUrl}
                        alt={sponsor.name}
                        className="object-contain max-h-full max-w-full"
                        loading="lazy"
                      />
                    </div>

                    <div className="flex flex-col min-w-0 flex-1">
                      <h4 className="font-bold text-[14px] text-[#0A2947] leading-snug mb-1">
                        {sponsor.name}
                      </h4>
                      <p className="text-[12px] text-gray-500 font-light leading-relaxed mb-3">
                        {sponsor.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2">
                        {sponsor.buttons.map((btn, btnIdx) => (
                          <a
                            key={btnIdx}
                            href={btn.link}
                            target={btn.link.startsWith("#") ? "_self" : "_blank"}
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center bg-[#0A2947] hover:bg-[#0A2947]/80 text-white font-medium text-[11px] px-3 py-1.5 rounded-full transition-all active:scale-95 cursor-pointer"
                          >
                            {btn.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
              */}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
