"use client";

import Image from "next/image";
import { motion } from "framer-motion";
export default function AccommodationHero() {
  return (
    <section className="relative w-full overflow-hidden bg-black px-4 pb-12 pt-32 md:px-6 md:pb-0 md:pt-40">
      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 md:grid-cols-12 md:gap-x-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex min-w-0 flex-col items-center text-center md:col-span-6 md:row-start-1 md:items-start md:self-end md:text-left"
        >
          <h1 className="text-3xl font-semibold uppercase leading-[1.1] tracking-tight text-white sm:text-4xl xl:text-6xl">
            Accommodation
          </h1>

          <p className="mt-2 text-lg font-light text-white/90 sm:text-xl xl:mt-3 xl:text-2xl">
            Exclusive Delegate Rates
          </p>

          <div className="mt-4 flex items-center justify-center gap-2 md:justify-start xl:mt-5">
            <div className="h-[3px] w-12 rounded-full bg-[#CEAC44]" />
            <div className="h-1.5 w-1.5 rounded-full bg-[#007CBA]" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
          className="relative mx-auto mt-6 aspect-[790/1024] h-[400px] max-w-full sm:h-[480px] md:col-span-6 md:col-start-7 md:row-span-2 md:row-start-1 md:mx-0 md:-mb-16 md:ml-auto md:mt-0 md:h-[480px] lg:-mb-20 lg:h-[620px] xl:-mb-28 xl:h-[780px]"
        >
          <Image
            src="/images/hotel-1.webp"
            alt="Holiday Inn Mayur Vihar, New Delhi"
            fill
            priority
            unoptimized
            className="object-contain object-bottom"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="relative z-10 -mt-20 flex min-w-0 flex-col items-center sm:-mt-24 md:col-span-6 md:row-start-2 md:mt-0 md:items-start md:self-start md:pb-24"
        >
          <div className="relative mt-0 w-full max-w-[460px] md:mt-8 xl:mt-10">
            <a
              href="#how-to-book"
              className="group flex w-full items-center justify-between gap-4 rounded-2xl bg-[#007CBA] px-5 pb-6 pt-4 text-left text-white shadow-[0_18px_40px_rgba(0,124,186,0.25)] transition-colors duration-300 hover:bg-[#0A8FD6] sm:px-6 sm:pb-7 sm:pt-5"
            >
              <span className="text-base font-bold uppercase leading-snug tracking-tight sm:text-lg xl:text-xl">
                Hotel Holiday Inn,
                <br />
                Mayur Vihar, New Delhi
              </span>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-white transition-transform duration-300 group-hover:translate-x-1 sm:h-11 sm:w-11">
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </a>
            <p className="absolute -bottom-3.5 left-5 inline-flex select-none items-center bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-wide text-black [clip-path:polygon(0_0,100%_0,94%_100%,0_100%)] sm:left-6 sm:text-xs">
              9<sup className="text-[0.6em]">th</sup>&nbsp;&amp;&nbsp;10
              <sup className="text-[0.6em]">th</sup>&nbsp;January 2027
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
