"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Phase = {
  id: string;
  phase: string;
  title: string;
  body: ReactNode;
};

const CARD_LOGO = "/images/logo2.png";

const PHASES: Phase[] = [
  {
    id: "phase-1",
    phase: "Phase-1",
    title: "Submit your Voice",
    body: (
      <>
        Register and share a{" "}
        <strong className="font-semibold text-neutral-900">
          2-minute video
        </strong>{" "}
        on the theme:{" "}
        <strong className="font-semibold text-neutral-900">
          “Are you ready to step into the spotlight?”
        </strong>{" "}
        We’re looking for{" "}
        <strong className="font-semibold text-neutral-900">
          clarity, originality and heart
        </strong>
        . This is your first step toward the spotlight.
      </>
    ),
  },
  {
    id: "phase-2",
    phase: "Phase-2",
    title: "Go LIVE and shine",
    body: (
      <>
        The{" "}
        <strong className="font-semibold text-neutral-900">
          Top 20 finalists
        </strong>{" "}
        will be invited to speak on our{" "}
        <strong className="font-semibold text-neutral-900">
          LIVE LinkedIn podcast
        </strong>
        . Here’s where your{" "}
        <strong className="font-semibold text-neutral-900">
          energy, authenticity and ability to connect
        </strong>{" "}
        truly matter.
      </>
    ),
  },
  {
    id: "phase-3",
    phase: "Phase-3",
    title: "Make the Final Cut",
    body: (
      <>
        Make it to the{" "}
        <strong className="font-semibold text-neutral-900">Top 10</strong> and
        get featured on the{" "}
        <strong className="font-semibold text-neutral-900">PSAI website</strong>.
        Final winners will be chosen based on{" "}
        <strong className="font-semibold text-neutral-900">
          jury scores (70%)
        </strong>{" "}
        and your{" "}
        <strong className="font-semibold text-neutral-900">
          social media impact (30%)
        </strong>
        . So post, engage and let your voice ripple outward.
      </>
    ),
  },
];

export default function Journey() {
  return (
    <section className="relative w-full bg-black-primary py-12 md:py-16 lg:py-24 px-4 md:px-6 overflow-hidden">
      <div className="relative z-10 max-w-[1440px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-[26px] sm:text-[28px] md:text-[32px] lg:text-4xl xl:text-5xl uppercase tracking-tight leading-tight text-white">
            The Qualification Journey
          </h2>

          <p className="mt-4 md:mt-5 text-sm md:text-[15px] lg:text-base leading-relaxed text-white/75">
            A clear transparent three-phase journey to identify and celebrate
            the{" "}
            <strong className="font-semibold text-white">
              impactful voice of India 2027
            </strong>
          </p>
        </motion.div>

        <div className="mt-10 md:mt-12 lg:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-6 lg:gap-7 xl:gap-8 items-stretch">
          {PHASES.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: 0.08 * index,
                ease: "easeOut",
              }}
              className={`relative h-full overflow-hidden rounded-2xl md:rounded-[1.35rem] bg-white border border-white/10 shadow-[0_16px_40px_rgba(0,0,0,0.28)] flex flex-col p-3.5 sm:p-4 ${
                index === 2
                  ? "md:col-span-2 md:max-w-md md:mx-auto lg:col-span-1 lg:max-w-none lg:mx-0 w-full"
                  : ""
              }`}
            >
              <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-0 w-16 h-16 sm:w-20 sm:h-20 lg:w-[5.25rem] lg:h-[5.25rem] pointer-events-none opacity-20">
                <Image
                  src={CARD_LOGO}
                  alt=""
                  fill
                  sizes="84px"
                  className="object-contain object-right object-bottom"
                />
              </div>

              <div className="relative z-10 rounded-[18px] sm:rounded-[20px] bg-[#EAEAEA] border border-gray-300/80 px-4 py-5 sm:px-5 sm:py-6 text-center transition-colors duration-300 hover:bg-[#F2F2F2]">
                <p className="text-xs sm:text-[13px] tracking-[0.18em] uppercase text-[#CEAC44] font-medium">
                  {item.phase}
                </p>
                <h3 className="mt-2 text-base sm:text-lg lg:text-xl font-bold uppercase tracking-tight text-black leading-snug">
                  {item.title}
                </h3>
              </div>

              <p className="relative z-10 mt-4 sm:mt-5 px-1 sm:px-2 pb-2.5 sm:pb-3 text-[14px] sm:text-[15px] leading-[1.65] text-neutral-700 text-center flex-1">
                {item.body}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
