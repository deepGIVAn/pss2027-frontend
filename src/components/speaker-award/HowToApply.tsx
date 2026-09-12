"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "../common/Button";

const INCLUDES = [
  "Eligibility to compete",
  "Digital certificate of participation",
  "Social media promotion (Phase 1)",
  "A potential gateway into India’s most powerful speaker network",
] as const;

export default function HowToApply() {
  return (
    <section
      id="apply"
      className="relative w-full bg-black-primary py-12 md:py-16 lg:py-24 px-4 md:px-6 overflow-hidden scroll-mt-24"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-[72px] xl:gap-[90px] items-stretch">
          {/* Image — left from md */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="order-1 md:col-span-6 w-full relative z-0 min-w-0 h-full"
          >
            <div className="relative mx-auto w-full max-w-xl md:max-w-none aspect-[4/3] md:aspect-auto md:h-full md:min-h-[400px] lg:min-h-[440px] pb-2 pl-2">
              <div
                aria-hidden
                className="absolute inset-0 -translate-x-2 translate-y-2 rounded-2xl md:rounded-[1.35rem] bg-white/30 pointer-events-none"
              />
              <div className="relative z-10 h-full min-h-[220px] md:min-h-[400px] lg:min-h-[440px] overflow-hidden rounded-2xl md:rounded-[1.35rem] border border-white/10 bg-white/5 shadow-[0_16px_36px_rgba(0,0,0,0.35)]">
                <Image
                  src="/images/preview-3.avif"
                  alt="Speaker on stage under spotlights"
                  fill
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </motion.div>

          {/* Content — right from md */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.06, ease: "easeOut" }}
            className="order-2 md:col-span-6 relative z-10 flex flex-col justify-center items-start text-left min-w-0"
          >
            <h2 className="text-[28px] sm:text-[30px] md:text-[32px] lg:text-[40px] xl:text-5xl uppercase tracking-tight leading-tight text-white max-w-xl">
              How to apply:
            </h2>

            <div className="flex items-center justify-start gap-2 mt-3 mb-5 md:mb-6">
              <div className="w-12 h-[3px] bg-[#CEAC44] rounded-full" />
              <div className="w-1.5 h-1.5 bg-[#007CBA] rounded-full" />
            </div>

            <p className="text-[15px] sm:text-base leading-[1.7] text-white/85 max-w-xl">
              Registration Fee:{" "}
              <strong className="font-semibold text-[#CEAC44]">
                <span className="text-[22px] sm:text-[24px] md:text-[26px] leading-none">
                  ₹999
                </span>{" "}
                only
              </strong>
            </p>

            <p className="mt-5 md:mt-6 text-[14px] sm:text-[15px] tracking-[0.14em] uppercase text-[#CEAC44] max-w-xl w-full">
              Includes:
            </p>

            <ul className="mt-3 space-y-3.5 md:space-y-4 w-full max-w-xl">
              {INCLUDES.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.08 + index * 0.06,
                    ease: "easeOut",
                  }}
                  className="flex items-start gap-3 text-left"
                >
                  <span
                    aria-hidden
                    className="mt-1 shrink-0 text-[#CEAC44] text-base leading-none"
                  >
                    ★
                  </span>
                  <p className="text-[15px] sm:text-base leading-[1.7] text-white/90 min-w-0">
                    {item}
                  </p>
                </motion.li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.4, delay: 0.35, ease: "easeOut" }}
              className="mt-6 md:mt-8 flex justify-start w-full"
            >
              <Button
                href="https://rzp.io/rzp/hmb10j3D"
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
              >
                Apply Now
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
