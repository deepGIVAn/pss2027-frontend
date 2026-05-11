"use client";

import React from "react";
import { motion } from "framer-motion";
import Button from "../common/Button";
import CurvedCarousel from "./CurvedCarousel";

const HeroSection = () => {
  return (
    <section className="relative w-full min-h-screen flex flex-col items-center bg-white overflow-hidden pt-32">
      <div className="max-w-5xl w-full flex flex-col items-center text-center z-10 px-4">
        {/* Date & Location */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex items-center gap-4 text-[#71717A] text-[11px] md:text-[13px] font-medium tracking-[0.3em] mb-10"
        >
          <span>9 — 10 JANUARY 2027</span>
          <span className="text-[10px] opacity-40">•</span>
          <span>NEW DELHI</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-[44px] md:text-[76px] leading-[1.05] font-bold text-black mb-10 tracking-[-0.03em] uppercase"
        >
          PROFESSIONAL SPEAKERS <br />
          SUMMIT 2027
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-[#374151] text-lg md:text-[21px] max-w-3xl mb-14 font-medium"
        >
          Where speakers get seen and corporates find voices that deliver.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center gap-5 mb-10"
        >
          <Button
            size="lg"
            className="primary"
          >
            Apply for an Invite
          </Button>
          <Button
            size="lg"
            className="h-11 px-5 rounded-full bg-[#1F2937] text-white hover:bg-black font-medium text-[16px] hover:shadow-lg hover:shadow-black/10 transition-all"
          >
            Get Tickets
          </Button>
        </motion.div>

        {/* Social Proof */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-[11px] md:text-[13px] text-[#4B5563] font-medium mb-20"
        >
          <span className="font-bold text-black">100+</span> people have already applied to buy tickets for 2027
        </motion.p>
      </div>

      {/* Curved Carousel Section */}
      <div className="w-full relative mt-[-50px]">
        <CurvedCarousel />
      </div>

      {/* White Footer/Next Section Placeholder to maintain theme */}
      <div className="w-full bg-white h-[200px] mt-[-1px]" />
    </section>
  );
};

export default HeroSection;
