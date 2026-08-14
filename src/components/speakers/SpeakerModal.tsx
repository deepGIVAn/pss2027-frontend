"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { IconX, IconBrandLinkedin, IconWorld, IconMicrophone } from "@tabler/icons-react";

export interface SpeakerModalData {
  name: string;
  subtitle: string;
  country: string;
  flagSrc: string;
  imageSrc: string;
  linkedinUrl?: string;
  websiteUrl?: string;
  podcastUrl?: string;
  paragraphs: string[];
  bgColor?: string;
  modalHeaderBg?: string;
  modalImageBg?: string;
}

interface SpeakerModalProps {
  isOpen: boolean;
  onClose: () => void;
  speaker: SpeakerModalData | null;
}

export default function SpeakerModal({ isOpen, onClose, speaker }: SpeakerModalProps) {
  // Prevent body scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen || !speaker) return null;

  const headerBg = speaker.modalHeaderBg || "#0A0B11";
  const imageBg = speaker.modalImageBg || speaker.bgColor || "#292A27";

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-md transition-opacity"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", duration: 0.5, bounce: 0.1 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col"
        >
          {/* Sticky Close Button Header */}
          <div className="absolute top-4 right-4 z-20">
            <button
              onClick={onClose}
              type="button"
              aria-label="Close modal"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shadow-sm backdrop-blur-md"
            >
              <IconX className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Scrollable Body */}
          <div className="overflow-y-auto custom-scrollbar flex flex-col">
            {/* Header Profile Info Section */}
            <div className="relative text-white p-6 sm:p-8 md:p-10 overflow-hidden" style={{ backgroundColor: headerBg }}>
              {/* Grid Background Pattern Overlay (3% Opacity) */}
              <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_85%_85%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

              <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8">
                {/* Speaker Photo Thumbnail */}
                <div
                  className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 rounded-2xl overflow-hidden shadow-lg shrink-0 group"
                  style={{ backgroundColor: imageBg }}
                >
                  <Image
                    src={speaker.imageSrc}
                    alt={speaker.name}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Top Right Flag Overlay on Image */}
                  <div className="absolute top-2.5 right-2.5 z-10" title={speaker.country}>
                    <Image
                      src={speaker.flagSrc}
                      alt={speaker.country}
                      width={30}
                      height={25}
                      className="object-cover rounded-[2px]"
                    />
                  </div>
                </div>

                {/* Speaker Main Info */}
                <div className="flex-1 text-center sm:text-left flex flex-col justify-center">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white tracking-tight leading-tight">
                    {speaker.name}
                  </h2>
                  
                  <p className="mt-2 text-sm sm:text-base font-semibold text-[#007CBA] leading-snug">
                    {speaker.subtitle}
                  </p>

                  {/* Social links - Clean Icons */}
                  <div className="mt-4 flex items-center justify-center sm:justify-start gap-4">
                    {speaker.linkedinUrl && (
                      <a
                        href={speaker.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-transform hover:scale-105"
                        aria-label="LinkedIn Profile"
                      >
                        <svg className="w-8 h-8 rounded-md" viewBox="0 0 24 24" fill="none">
                          <rect width="24" height="24" rx="4" fill="#0A66C2" />
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M6.94 5a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM5.5 9.5h2.88v9.5H5.5v-9.5zM13.44 9.5h-2.76v9.5h2.88v-4.9c0-2.71.74-3.52 2.37-3.52 1.6 0 1.77 1.25 1.77 3.63v4.79h2.88v-5.46c0-3.32-1.74-4.82-4.1-4.82-1.92 0-2.78 1.06-3.04 1.78h-.04V9.5z"
                            fill="#FFFFFF"
                          />
                        </svg>
                      </a>
                    )}
                    {speaker.websiteUrl && (
                      <a
                        href={speaker.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-300 hover:text-white transition-colors"
                        aria-label="Website"
                      >
                        <IconWorld className="w-7 h-7" />
                      </a>
                    )}
                    {speaker.podcastUrl && (
                      <a
                        href={speaker.podcastUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#CEAC44] hover:opacity-80 transition-opacity"
                        aria-label="Podcast"
                      >
                        <IconMicrophone className="w-7 h-7" style={{ color: "#CEAC44" }} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom About Section (White Background) */}
            <div className="bg-white text-slate-900 p-6 sm:p-8 md:p-10 space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-1.5 h-6 bg-[#007CBA] rounded-full" />
                <h3 className="text-xl font-bold text-slate-900 tracking-wide">
                  About {speaker.name}
                </h3>
              </div>

              <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                {speaker.paragraphs.map((p, idx) => {
                  const isLink = p.startsWith("http://") || p.startsWith("https://");
                  if (isLink) {
                    return (
                      <p key={idx} className="pt-2">
                        <a
                          href={p}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-[#007CBA] hover:underline font-semibold text-sm sm:text-base"
                        >
                          <IconWorld className="w-4 h-4" />
                          <span>{p}</span>
                        </a>
                      </p>
                    );
                  }
                  return <p key={idx}>{p}</p>;
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
