"use client";

import React from "react";
import { motion } from "framer-motion";
import Button from "../common/Button";
import HeroCarouselGate from "./HeroCarouselGate";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative z-[5] flex min-h-0 w-full flex-col items-center bg-white mt-10 md:mt-none pt-32"
    >
      <div className="relative z-20 max-w-5xl w-full flex flex-col items-center text-center px-4 bg-white">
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

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="text-black text-lg md:text-[21px] max-w-4xl mb-10 font-normal"
        >
          Where Speakers Get Seen and Corporates Find Voices That Deliver
        </motion.p>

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
        </motion.div>
      </div>

      <div className="relative z-[6] mt-8 md:mt-[-100px] mb-[-15px] md:mb-0 w-full 2xl:mt-[-65px]">
        <HeroCarouselGate />
      </div>
    </section>
  );
};

export default HeroSection;
