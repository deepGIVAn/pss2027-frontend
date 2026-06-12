"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ImageWithLoader from "../common/ImageWithLoader";
import {
  IconBriefcase,
  IconUsers,
  IconAtom,
  IconRocket,
  IconNetwork,
  IconHierarchy2,
} from "@tabler/icons-react";

const CAROUSEL_IMAGES = [
  "/images/coporates-speakers/1.webp",
  "/images/coporates-speakers/2.webp",
  "/images/coporates-speakers/3.webp",
  "/images/carousel/11.avif",
  "/images/carousel/13.avif",
  "/images/carousel/14.avif",
  "/images/carousel/15.avif",
  "/images/carousel/3.webp",
  "/images/carousel/8.webp",
];

export default function HowPsaiAddsValue() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % CAROUSEL_IMAGES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative pt-16 lg:pt-18 pb-24 lg:pb-28 overflow-hidden bg-white text-black">
      <div className="max-w-7xl 2xl:max-w-[1450px] mx-auto px-6 md:px-8">
        
        {/* Header Container */}
        <div className="text-center mb-16 md:mb-24 lg:mb-32">
            <h2 className="text-3xl md:text-5xl font-regular leading-tight tracking-tight text-black uppercase">
              Corporates & speakers
            </h2>
        </div>

        {/* 3-Column Layout */}
        <div className="relative flex flex-col lg:flex-row items-stretch justify-center gap-6 lg:gap-6 max-w-7xl mx-auto">
          
          {/* Left Card Box */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/3 bg-[#EFF4F9] rounded-[36px] md:rounded-[40px] p-8 md:p-10 flex flex-col justify-between relative z-0 border border-[#EFF4F9] order-2 lg:order-1"
          >
            {/* Rotated background shadow box */}
            <div className="absolute inset-0 bg-[#EFF4F9] rounded-[44px] -rotate-[4deg] -z-10 origin-center opacity-30 scale-[1.02] translate-y-1.5 -translate-x-4 border border-[#EFF4F9]/50" />

            {/* Top background image */}
            <div
              className="absolute top-0 rounded-[36px] md:rounded-[40px] inset-x-0 h-[140px] bg-cover bg-center pointer-events-none opacity-45"
              style={{
                backgroundImage: "url('/images/pss_bg_card.jpeg')",
                maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)",
                WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)",
                transform: "scaleX(-1)"
              }}
            />

            <div className="flex flex-col gap-4">
              <h3 className="text-[32px] md:text-[28px] lg:text-[40px] text-[#0A2947] font-semibold leading-none mb-2 text-center">Corporates</h3>
              {/* Item 1 */}
              <div className="border-b border-black/10 pb-6 last:border-b-0 last:pb-0">
                <div className="text-[#007CBA] mb-4">
                  <IconBriefcase size={28} stroke={1.5} />
                </div>
                <h4 className="text-xl font-bold text-black mb-2">The C-Suite</h4>
                <p className="text-sm text-black/80 leading-relaxed font-light">
                  Steering enterprise and industry transformation through Agentic AI.
                </p>
              </div>

              {/* Item 2 */}
              <div className="border-b border-black/10 pb-6 last:border-b-0 last:pb-0">
                <div className="text-[#007CBA] mb-4">
                  <IconUsers size={28} stroke={1.5} />
                </div>
                <h4 className="text-xl font-bold text-black mb-2">Industry Decision Makers</h4>
                <p className="text-sm text-black/80 leading-relaxed font-light">
                  Driving large scale adoption of autonomous and intelligent systems.
                </p>
              </div>

              {/* Item 3 */}
              <div className="pb-0">
                <div className="text-[#007CBA] mb-4">
                  <IconAtom size={28} stroke={1.5} />
                </div>
                <h4 className="text-xl font-bold text-black mb-2">Engineers & Researchers</h4>
                <p className="text-sm text-black/80 leading-relaxed font-light">
                  Building models that push cognitive boundaries.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Central Image Slideshow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-[34%] flex items-center justify-center z-10 order-1 lg:order-2 lg:-mt-28 lg:-mx-6"
          >
            <div className="relative aspect-[3/4] w-full max-w-[400px] lg:max-w-none rounded-[32px] md:rounded-[40px] overflow-hidden shadow-[0_20px_50px_rgba(10,41,71,0.15)] bg-[#EFF4F9] border border-black/5">
              <AnimatePresence>
                <motion.div
                  key={currentImageIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8 }}
                  className="absolute inset-0 w-full h-full"
                >
                  <ImageWithLoader
                    src={CAROUSEL_IMAGES[currentImageIndex]}
                    alt={`Summit Image ${currentImageIndex}`}
                    fill
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>
              {/* Subtle visual gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none z-10" />
            </div>
          </motion.div>

          {/* Right Card Box */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/3 bg-[#EFF4F9] rounded-[36px] md:rounded-[40px] p-8 md:p-10 flex flex-col justify-between relative z-0 border border-[#EFF4F9] order-3"
          >
            {/* Rotated background shadow box */}
            <div className="absolute inset-0 bg-[#EFF4F9] rounded-[44px] rotate-[4deg] -z-10 origin-center opacity-30 scale-[1.02] translate-y-1.5 translate-x-4 border border-[#EFF4F9]/50" />
            
            {/* Top background image */}
            <div
              className="absolute top-0 rounded-[36px] md:rounded-[40px] inset-x-0 h-[140px] bg-cover bg-center pointer-events-none opacity-45"
              style={{
                backgroundImage: "url('/images/pss_bg_card.jpeg')",
                maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)",
                WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)"
              }}
            />

            <div className="flex flex-col gap-4">
              <h3 className="text-[32px] md:text-[28px] lg:text-[40px] text-[#0A2947] font-semibold leading-none mb-2 text-center">Speakers</h3>
              {/* Item 1 */}
              <div className="border-b border-black/10 pb-6 last:border-b-0 last:pb-0">
                <div className="text-[#007CBA] mb-4">
                  <IconRocket size={28} stroke={1.5} />
                </div>
                <h4 className="text-xl font-bold text-black mb-2">Founders, Startups & MSMEs</h4>
                <p className="text-sm text-black/80 leading-relaxed font-light">
                  Building and scaling real world Agentic AI solutions.
                </p>
              </div>

              {/* Item 2 */}
              <div className="border-b border-black/10 pb-6 last:border-b-0 last:pb-0">
                <div className="text-[#007CBA] mb-4">
                  <IconNetwork size={28} stroke={1.5} />
                </div>
                <h4 className="text-xl font-bold text-black mb-2">Policy & Ecosystem Builders</h4>
                <p className="text-sm text-black/80 leading-relaxed font-light">
                  Shaping national AI vision, governance, and enablement frameworks.
                </p>
              </div>

              {/* Item 3 */}
              <div className="pb-0">
                <div className="text-[#007CBA] mb-4">
                  <IconHierarchy2 size={28} stroke={1.5} />
                </div>
                <h4 className="text-xl font-bold text-black mb-2">Future Workforce Architects</h4>
                <p className="text-sm text-black/80 leading-relaxed font-light">
                  Designing skills, roles, and pathways for the human and agent workplace.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
