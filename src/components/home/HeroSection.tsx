"use client";

import React from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Button from "../common/Button";

const CurvedCarousel = dynamic(() => import("./CurvedCarousel"), { ssr: false });

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative z-[5] flex min-h-0 w-full flex-col items-center bg-white mt-10 md:mt-none pt-32"
    >
      <div className="max-w-5xl w-full flex flex-col items-center text-center z-10 px-4">
        {/* Date & Location
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex items-center gap-4 subtitle-1 mb-6"
        >
          <span>9 - 10 JANUARY 2027</span>
          <span className="text-[10px] opacity-40">•</span>
          <span>NEW DELHI</span>
        </motion.div> */}

        {/* Date Subheading */}

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-[34px] md:text-[64px] leading-[1.05] font-semibold text-black mb-6 tracking-[-0.03em] uppercase"
        >
          PROFESSIONAL SPEAKERS <br />
          SUMMIT 2027
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-black text-lg md:text-[18px] max-w-4xl mb-6 font-semibold"
        >
          9th & 10th January 2027
        </motion.p>

        {/* Tagline Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="text-black text-lg md:text-[21px] max-w-4xl mb-10 font-normal"
        >
          Where Speakers Get Seen and Corporates Find Voices That Deliver
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center gap-5 mb-6"
        >
          <Button
            size="lg"
            variant="primary"
            className="uppercase text-[13px]"
          >
            Secure Your Seat at PSS 2027
          </Button>
          {/* <Button
            size="lg"
            variant="primary"
            className="uppercase text-[13px] bg-[#1F2937] text-white hover:bg-black transition-all"
          >
            Bring Your Team as Corporate Delegates
          </Button> */}
        </motion.div>
      </div>

      {/* Curved carousel: dark backing so WebGL transparency matches Wisdom section */}
      <div className="relative z-[6] mt-[-40px] md:mt-[-100px] mb-[-15px] md:mb-0 w-full 2xl:mt-[-65px]">
        <CurvedCarousel />
      </div>
    </section>
  );
};

export default HeroSection;
