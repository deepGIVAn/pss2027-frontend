"use client";

import React from "react";
import { motion } from "framer-motion";

const AboutPss = () => {
  return (
    <section className="relative w-full bg-[#FFFFFF] py-16 md:py-24 px-6 md:px-12 lg:px-16 overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row items-stretch md:items-start gap-6 md:gap-10 lg:gap-16">
          {/* Left Heading Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full md:w-[30%] shrink-0 flex flex-col justify-start text-center md:text-left"
          >
            <h2 className="heading-1 uppercase">
              ABOUT <br className="hidden md:inline" />
              PSS 2027
            </h2>
          </motion.div>

          {/* Divider Line */}
          <motion.div
            initial={{ scaleY: 0, opacity: 0 }}
            whileInView={{ scaleY: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="hidden md:block w-[3px] self-stretch min-h-[140px] bg-[#E3C770] origin-top shrink-0"
          />

          {/* Mobile Divider Line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="block md:hidden h-[3px] w-20 bg-[#E3C770] origin-center mx-auto my-2"
          />

          {/* Right Text Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="w-full max-w-3xl flex-1 flex flex-col gap-6 subtitle-2 text-center md:text-left"
          >
            <p>
              <strong>Professional Speakers Summit</strong> (PSS) is the annual flagship event of the Professional Speakers Association of India (PSAI). Now in its 9th edition, PSS 2027 is the only summit in India that brings professional speakers and the corporate world together under one roof.
            </p>
            <p>
              PSS 2027 is taking place on 9–10 January 2027 in New Delhi, under the theme &ldquo;Amplify to Flourish.&rdquo; The summit is guided by a simple philosophy to serve both the professional speaking community and the corporate world.
            </p>
            <p className="italic text-black text-base md:text-lg font-medium mt-2">
              &ldquo;Where speakers get seen and corporates find the voices that deliver&rdquo;
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutPss;
