"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const CRITERIA = [
  "Content Clarity & Originality",
  "Delivery Style & Presence",
  "Impact of Message",
  "Emotional & Intellectual Engagement",
  "Storytelling Power",
] as const;

export default function Evaluation() {
  return (
    <section className="relative w-full bg-white py-12 md:py-16 lg:py-24 px-4 md:px-6 overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-[72px] xl:gap-[90px] items-stretch">
          {/* Content — left from md */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="order-2 md:order-1 md:col-span-6 relative z-10 flex flex-col justify-center items-start text-left min-w-0"
          >
            <h2 className="text-[26px] sm:text-[28px] md:text-[30px] lg:text-[38px] xl:text-5xl uppercase tracking-tight leading-tight text-black max-w-xl">
              Evaluation Criteria:
            </h2>

            <div className="flex items-center justify-start gap-2 mt-3 mb-5 md:mb-6">
              <div className="w-12 h-[3px] bg-[#007CBA] rounded-full" />
              <div className="w-1.5 h-1.5 bg-[#CEAC44] rounded-full" />
            </div>

            <ul className="space-y-3.5 md:space-y-4 w-full max-w-xl">
              {CRITERIA.map((item) => (
                <li key={item} className="flex items-start gap-3 text-left">
                  <span
                    aria-hidden
                    className="mt-px shrink-0 text-[15px] leading-none"
                  >
                    ✨
                  </span>
                  <p className="text-[14px] sm:text-[15px] leading-[1.65] text-neutral-700 min-w-0">
                    <strong className="font-semibold text-neutral-900">
                      {item}
                    </strong>
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Image — right from md */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.06, ease: "easeOut" }}
            className="order-1 md:order-2 md:col-span-6 w-full relative z-0 min-w-0 h-full"
          >
            <div className="relative mx-auto w-full max-w-xl md:max-w-none aspect-[4/3] md:aspect-auto md:h-full md:min-h-[400px] lg:min-h-[440px] pb-2 pr-2">
              <div
                aria-hidden
                className="absolute inset-0 translate-x-2 translate-y-2 rounded-2xl md:rounded-[1.35rem] bg-[#E3C770]/18 pointer-events-none"
              />
              <div className="relative z-10 h-full min-h-[220px] md:min-h-[400px] lg:min-h-[440px] overflow-hidden rounded-2xl md:rounded-[1.35rem] border border-[#E3C770]/30 bg-[#EAEAEA] shadow-[0_16px_36px_rgba(10,11,17,0.08)]">
                <Image
                  src="/images/card6.webp"
                  alt="Speaker presenting to an audience"
                  fill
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
