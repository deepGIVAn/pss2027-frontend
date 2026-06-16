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
      </div>

      {/* Paragraphs Container */}
      <div className="container max-w-6xl relative z-10 mx-auto px-6 md:px-12 lg:px-16 flex flex-col items-center mt-8">
        {/* Paragraphs Area with Left & Right Vertical Dividers */}
        <div className="relative flex items-stretch justify-center gap-6 md:gap-10 px-4 md:px-12 w-full max-w-6xl">
          {/* Left Vertical Divider Line */}
          <div className="hidden md:block w-[3px] bg-[#E3C770] shrink-0 rounded-full" />

          {/* Paragraphs Content */}
          <div className="flex-1 flex flex-col items-center justify-center">
            {/* Content Paragraph Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              viewport={{ once: true }}
              className="subtitle-2 !text-neutral-300 text-center w-full"
            >
              <p>
                The Professional Speakers Association of India (PSAI) is a registered not-for-profit organisation working through its seven chapters to promote professional speaking as a career and to position Indian speakers internationally within the estimated US$3 billion speaking industry. Established in 2019, PSAI has grown steadily and is making its mark on the global stage.
              </p>
            </motion.div>

            {/* Middle Content Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="subtitle-2 !text-neutral-300 text-center w-full my-6"
            >
              <p>
                Professional speakers are more than speakers. They are subject matter experts and change agents who transform people, businesses, organisations, and society.
              </p>
            </motion.div>

            {/* Remaining Content Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="subtitle-2 !text-neutral-300 text-center w-full flex flex-col gap-6"
            >
              <p>
                PSAI is a proud member of the Global Speakers Federation (GSF); a membership that gives PSAI international stature, global reach, and access to world-class developmental resources for its members.
              </p>
              <p>
                As a GSF member, PSAI stands alongside the world&apos;s leading speakers associations, connecting Indian speakers to a truly global community and opening doors to international stages, partnerships, and opportunities.
              </p>
            </motion.div>
          </div>

          {/* Right Vertical Divider Line */}
          <div className="hidden md:block w-[3px] bg-[#E3C770] shrink-0 rounded-full" />
        </div>
      </div>
    </section>
  );
}

export default memo(AboutPsai);
