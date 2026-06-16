"use client";

import React, { memo } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

function AboutGsf() {
  return (
    <section 
      className="relative w-full bg-white py-16 md:py-24 px-6 md:px-12 lg:px-16 overflow-hidden"
      aria-label="About Global Speakers Federation"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10 md:gap-16 lg:gap-24">
          
          {/* Left Text Content Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full md:w-[35%] flex flex-col justify-center items-center md:items-start text-center md:text-left"
          >
            <h2 className="heading-1 uppercase">
              GLOBAL SPEAKERS <br />
              FEDERATION (GSF)
            </h2>
            
            {/* Accent gold line */}
            <div className="w-20 h-[3px] bg-[#E3C770] my-6 md:my-8 rounded-full mx-auto md:mx-0" />
            
            <p className="subtitle-2 max-w-xl">
              PSAI is a proud member of the Global Speakers Federation (GSF), a collaborative body of 17 member associations representing more than 20 countries, along with several emerging affiliates. This membership gives PSAI a truly international stature, reach and access to global developmental resources.
            </p>
          </motion.div>

          {/* Right Image Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="w-full md:w-[50%] flex justify-center items-center"
          >
            <Image
              src="/images/gsf.png"
              alt="Global Speakers Federation logo with hearts and globe map showing partner associations"
              width={1000}
              height={398}
              priority
              className="w-full h-auto max-w-[350px] md:max-w-[600px] object-cover"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default memo(AboutGsf);
