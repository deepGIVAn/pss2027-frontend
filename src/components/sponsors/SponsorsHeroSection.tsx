"use client";

import { motion } from "framer-motion";

export default function SponsorsHeroSection() {
  return (
    <section className="relative w-full bg-black pt-52 md:pt-60 pb-28 md:pb-36 flex items-center justify-center overflow-hidden select-none">
      {/* Grid background pattern with enhanced visibility */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff12_1px,transparent_1px),linear-gradient(to_bottom,#ffffff12_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,#000_85%,transparent_100%)] pointer-events-none" />

      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 w-[350px] h-[350px] rounded-full bg-[#007CBA]/10 blur-[100px] pointer-events-none" />

      {/* Centered Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center justify-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-4xl lg:text-4xl xl:text-6xl font-semibold text-white tracking-tight leading-[1.1] uppercase drop-shadow-2xl max-w-4xl"
        >
          SPONSORSHIP AT PSS 2027
        </motion.h1>
      </div>
    </section>
  );
}
