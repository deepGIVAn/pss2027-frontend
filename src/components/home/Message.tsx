"use client";

import React from "react";
import { motion } from "framer-motion";

interface MessageProps {
  title?: string;
  description?: string;
  highlightText?: string;
  accentText?: string;
  className?: string;
}

export default function Message({
  title = "Lorem ipsum dolor sit amet",
  description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  highlightText = "Lorem, President",
  accentText = "Professional Speakers Summit",
  className = "",
}: MessageProps) {
  const renderTitle = (str: string) => {
    const target = "sit amet";
    const index = str.toLowerCase().indexOf(target);
    if (index === -1) return str;

    const before = str.substring(0, index);
    const match = str.substring(index, index + target.length);
    const after = str.substring(index + target.length);

    return (
      <>
        {before}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E3C770] via-[#F5E2A3] to-[#E3C770]">
          {match}
        </span>
        {after}
      </>
    );
  };

  return (
    <section className={`w-full py-16 md:py-24 bg-white overflow-hidden ${className}`}>
      <div className="mx-auto w-full max-w-[1440px] px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-6 md:mb-8">
          <h2 className="text-3xl md:text-5xl font-regular leading-tight tracking-tight text-black uppercase">
            {renderTitle(title)}
          </h2>
        </div>

        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center md:items-stretch justify-center gap-6 md:gap-12 relative">
          
          {/* Left brand accent line */}
          <motion.div
            initial={{ scaleY: 0, opacity: 0 }}
            whileInView={{ scaleY: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="h-[3px] md:w-[2px] md:h-auto brand-accent-line rounded-full shrink-0 z-10 self-center md:self-stretch origin-top"
          />

          {/* Centered Message Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex-1 flex flex-col items-center justify-center text-center py-2"
          >
            {/* Paragraph 1: Main description */}
            <p className="text-[#6B7280] text-base md:text-lg lg:text-[18px] font-normal leading-relaxed tracking-normal max-w-3xl mb-8 md:mb-10 text-center">
              {description}
            </p>

            {/* Paragraph 2: Highlight text */}
            <p className="text-[#111827] text-lg md:text-xl lg:text-[22px] font-semibold leading-snug tracking-tight mb-2 text-center">
              {highlightText}
            </p>
            <p className="text-[#111827] font-semibold text-lg md:text-xl lg:text-[22px] leading-snug tracking-tight text-center">
              {accentText}
            </p>
          </motion.div>

          {/* Right brand accent line */}
          <motion.div
            initial={{ scaleY: 0, opacity: 0 }}
            whileInView={{ scaleY: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="h-[3px] md:w-[2px] md:h-auto brand-accent-line rounded-full shrink-0 z-10 self-center md:self-stretch origin-bottom"
          />

        </div>
      </div>
    </section>
  );
}
