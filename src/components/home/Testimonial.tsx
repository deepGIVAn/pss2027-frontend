"use client";

import React, { useEffect, useState } from "react";
import ImageWithLoader from "../common/ImageWithLoader";
import { motion } from "framer-motion";
import { fetchRandomPulse } from "@/src/lib/api";

interface PulseData {
  id: number;
  name: string;
  text: string;
  atWork: string;
}

const pulses: PulseData[] = [
  {
    id: 2,
    name: "Chris Anderson (TED)",
    text: "Give a talk one core idea, not five. Build that single idea in the listener’s mind.",
    atWork: "Before any meeting or deck, write the single sentence you want people to repeat afterwards, then cut anything that doesn’t serve it.",
  },
];

const disclaimerText = "Disclaimer: PSAI Pulses are paraphrased principles inspired by each speaker, not verbatim quotes. Names credit the idea, not exact words.";

export default function Testimonial() {
  const [pulse, setPulse] = useState<PulseData>(pulses[0]);

  useEffect(() => {
    let isMounted = true;
    fetchRandomPulse()
      .then((data) => {
        if (isMounted) {
          setPulse({
            id: data.id,
            name: data.name,
            text: data.text,
            atWork: data.at_work,
          });
        }
      })
      .catch((err) => {
        console.warn("Failed to load pulse from API, using default static pulse:", err);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section
      className="relative w-full pb-28 bg-black-primary overflow-hidden -mt-px"
    >
      {/* Cinematic Golden Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[radial-gradient(circle,rgba(227,199,112,0.04)_0%,rgba(0,0,0,0)_70%)] blur-[100px] pointer-events-none z-0" />

      <div className="mx-auto w-full max-w-[1440px] px-6 relative z-10">
        {/* Subtitle & Title */}
        <div className="flex flex-col items-center text-center mb-12 md:mb-16">
          <h2 className="heading-1 text-white uppercase">
            PSS Pulse
          </h2>
        </div> 

        {/* Centered Single Card Container */}
        <div className="w-full max-w-3xl mx-auto">
          {[pulse].map((item) => (
            <div key={item.id} className="relative flex flex-col pt-6 px-4 pb-8 min-h-[360px]">
              
              {/* Exact Golden Dot Grid Pattern Placement behind the white card */}
              <div
                className="absolute pointer-events-none text-[#EBD07F]/30 rounded-2xl"
                style={{
                  zIndex: 0,
                  top: "2.5rem",
                  left: "2.5rem",
                  right: "0.25rem",
                  bottom: "0.25rem",
                  backgroundImage: "radial-gradient(currentColor 1.5px, transparent 1.5px)",
                  backgroundSize: "10px 10px",
                  backgroundPosition: "bottom right",
                }}
              />

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="relative overflow-hidden bg-white border border-gray-200 hover:border-[#CEAC44]/35 rounded-2xl p-6 md:p-8 flex flex-col shadow-[0_15px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(206,172,68,0.06)] transition-all duration-300 min-h-[380px] group z-10 flex-1"
              >
                {/* Brand watermark background pattern */}
                <div className="absolute right-0 md:-right-10 bottom-4 w-[120px] h-[120px] md:w-[240px] md:h-[100px] opacity-[0.15] group-hover:opacity-[0.25] transition-opacity duration-300 pointer-events-none select-none z-0">
                  <ImageWithLoader
                    src="/images/logo2.png"
                    alt=""
                    fill
                    sizes="120px"
                    loading="lazy"
                    className="object-contain"
                    useSkeleton={false}
                  />
                </div>

                <div className="absolute w-16 h-16 bg-[#CEAC44] top-0 right-0 translate-x-1/2 -translate-y-1/2 rotate-[45deg]">
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 z-10">
                  {/* Speaker Author Name (Top Center) */}
                  <div className="text-center w-full mb-6">
                    <cite className="not-italic text-sm md:text-base font-bold text-[#CEAC44] uppercase tracking-widest font-unbounded">
                      {item.name}
                    </cite>
                  </div>
                  
                  {/* On Stage Section */}
                  <div className="flex flex-col mb-5">
                    <div className="text-xs md:text-sm font-bold text-black uppercase tracking-wider font-unbounded mb-2 border-b-2 border-black pb-0.5 w-fit">
                      On Stage
                    </div>
                    <blockquote className="text-sm md:text-base font-medium leading-relaxed text-black/95 tracking-tight font-sans">
                      {item.text}
                    </blockquote>
                  </div>
                  
                  {/* At Work Section */}
                  <div className="flex flex-col mb-6">
                    <div className="text-xs md:text-sm font-bold text-black uppercase tracking-wider font-unbounded mb-2 border-b-2 border-black pb-0.5 w-fit">
                      At Work
                    </div>
                    <p className="text-xs md:text-sm text-black/75 leading-relaxed font-medium font-sans">
                      {item.atWork}
                    </p>
                  </div>

                  {/* Disclaimer block */}
                  <p className="text-[9px] text-black/40 italic leading-normal font-sans mt-auto pt-4 border-t border-black/5">
                    {disclaimerText}
                  </p>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
