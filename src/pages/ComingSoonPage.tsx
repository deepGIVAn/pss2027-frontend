"use client";

import { motion } from "framer-motion";
import WebLayout from "../components/common/WebLayout";

export default function ComingSoonPage() {
  return (
    <WebLayout footer={true} header={true}>
      <section className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center bg-white px-4 pt-36 pb-20 overflow-hidden">
        {/* Modern grid background pattern */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

        <div className="max-w-3xl w-full flex flex-col items-center text-center">
          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="text-[36px] md:text-[60px] leading-[1.1] font-semibold text-black tracking-[-0.03em] uppercase mb-6 font-unbounded"
          >
            Coming <span className="text-[var(--blue-primary)]">Soon</span>
          </motion.h1>

          {/* Subheading text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-black/70 text-base md:text-lg max-w-xl mb-12 font-normal leading-relaxed font-sans"
          >
            We are currently designing and preparing this section for the Professional Speakers Summit 2027.
          </motion.p>

        </div>
      </section>
    </WebLayout>
  );
}