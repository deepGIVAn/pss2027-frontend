"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

const INCLUDES: { label: string; icon: ReactNode }[] = [
  {
    label: "Breakfast",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 9h13v4a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6V9Z" />
        <path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17" />
        <path d="M8 3v3M12 3v3" />
      </svg>
    ),
  },
  {
    label: "Complimentary Wi-Fi",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 8.5a15 15 0 0 1 20 0" />
        <path d="M5 12a10 10 0 0 1 14 0" />
        <path d="M8.5 15.5a5 5 0 0 1 7 0" />
        <circle cx="12" cy="19" r="1" fill="currentColor" />
      </svg>
    ),
  },
];

const NIGHTS = ["8", "9", "10"] as const;

export default function StayDetails() {
  return (
    <section className="relative w-full overflow-hidden bg-white px-4 py-12 md:px-6 md:py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-12 md:gap-10 lg:gap-[72px] xl:gap-[90px]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.06, ease: "easeOut" }}
            className="order-2 flex min-w-0 flex-col items-start justify-center text-left md:order-1 md:col-span-6"
          >
            <h2 className="max-w-xl text-[26px] uppercase leading-tight tracking-tight text-black sm:text-[28px] md:text-[30px] lg:text-[38px] xl:text-5xl">
              It&apos;s time you book your stay for PSS 2027
            </h2>

            <div className="mb-4 mt-3 flex items-center justify-start gap-2 md:mb-5">
              <div className="h-[3px] w-12 rounded-full bg-[#007CBA]" />
              <div className="h-1.5 w-1.5 rounded-full bg-[#CEAC44]" />
            </div>

            <p className="max-w-xl text-sm leading-relaxed text-neutral-700 md:text-[14px] lg:text-[15px] xl:text-base">
              Stay at the summit venue,{" "}
              <strong className="font-semibold text-neutral-900">
                Holiday Inn, Mayur Vihar, New Delhi
              </strong>
              , at:
            </p>

            <div className="mt-5 w-full max-w-xl rounded-[6px] bg-[#E3C770]/16 px-5 py-5 sm:px-6 sm:py-6 md:mt-6">
              <p className="flex flex-wrap items-baseline gap-x-2 text-black">
                <span className="text-[34px] font-bold leading-none tracking-tight sm:text-[40px]">
                  ₹8,200
                </span>
                <span className="text-base font-medium sm:text-lg">
                  + taxes per night
                </span>
              </p>
              <p className="mt-2 text-[14px] text-black/75 sm:text-[15px]">
                (Double occupancy)
              </p>
            </div>

            <div className="mt-6 grid w-full max-w-xl grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-[#007CBA]">
                  Includes
                </p>
                <ul className="mt-3 space-y-2.5">
                  {INCLUDES.map((item) => (
                    <li key={item.label} className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#007CBA]/10 text-[#007CBA]">
                        {item.icon}
                      </span>
                      <span className="text-[15px] font-medium text-neutral-900">
                        {item.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-[#007CBA]">
                  Available for the nights of
                </p>
                <div className="mt-3 flex gap-2.5">
                  {NIGHTS.map((day) => (
                    <div
                      key={day}
                      className="flex w-[68px] flex-col items-center overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_6px_18px_rgba(10,11,17,0.06)]"
                    >
                      <span className="w-full bg-black-primary py-1 text-center text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E3C770]">
                        Jan
                      </span>
                      <span className="py-1.5 text-[24px] font-bold leading-none text-black">
                        {day}
                      </span>
                      <span className="pb-1.5 text-[10px] font-medium text-neutral-500">
                        2027
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative z-0 order-1 h-full w-full min-w-0 md:order-2 md:col-span-6"
          >
            <div className="relative mx-auto aspect-[4/3] w-full max-w-xl pb-2 pr-2 md:aspect-auto md:h-full md:min-h-[440px] md:max-w-none">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 translate-x-2 translate-y-2 rounded-2xl bg-[#E3C770]/18 md:rounded-[1.35rem]"
              />
              <div className="relative z-10 h-full min-h-[220px] overflow-hidden rounded-2xl border border-[#E3C770]/30 bg-[#EAEAEA] shadow-[0_16px_36px_rgba(10,11,17,0.08)] md:min-h-[440px] md:rounded-[1.35rem]">
                <Image
                  src="/images/journey6.avif"
                  alt="Guest room at Holiday Inn Mayur Vihar"
                  fill
                  unoptimized
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
