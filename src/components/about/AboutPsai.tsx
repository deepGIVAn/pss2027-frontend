"use client";

import React, { memo } from "react";
import { motion } from "framer-motion";

function AboutPsai() {
  return (
    <section
      className="relative z-[8] w-full overflow-visible bg-black-primary py-20 md:py-28"
      aria-label="About PSAI"
    >
      {/* Cinematic Golden Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[radial-gradient(circle,rgba(227,199,112,0.06)_0%,rgba(0,0,0,0)_70%)] blur-[100px] pointer-events-none z-0" />

      <div className="container max-w-5xl relative z-10 mx-auto px-6 md:px-12 lg:px-16 flex flex-col items-center">
        {/* Title Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center flex flex-col items-center"
        >
          <h2 className="heading-1 uppercase text-white mb-6">
            PROFESSIONAL SPEAKERS ASSOCIATION OF INDIA (PSAI)
          </h2>
        </motion.div>

        {/* Content Paragraph Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          viewport={{ once: true }}
          className="subtitle-2 !text-neutral-300 text-center"
        >
          <p>
            The Professional Speakers Association of India (PSAI) is registered &ldquo;not-for-profit&rdquo; body working through its seven chapters to promote professional speaking as a career and to position Indian speakers internationally within the estimated US$3 billion* speaking industry. It was established in 2019 and has been growing and making a mark internationally.
          </p>
        </motion.div>

        {/* Quote Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
          className="w-full max-w-4xl mt-8"
        >
          <div className="relative flex items-center justify-center gap-6 md:gap-8 px-4 md:px-12">
            {/* Left Vertical Divider Line */}
            <div className="w-[3px] h-16 md:h-20 bg-[#E3C770] shrink-0 rounded-full" />

            {/* Quote Text */}
            <blockquote className="flex-1 text-center text-sm sm:text-md md:text-lg lg:text-xl text-white italic font-normal leading-relaxed tracking-wide">
              Professional speakers are not mere speakers. They are change agents &mdash; they speak to transform people, businesses, organizations and society.
            </blockquote>

            {/* Right Vertical Divider Line */}
            <div className="w-[3px] h-16 md:h-20 bg-[#E3C770] shrink-0 rounded-full" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default memo(AboutPsai);
