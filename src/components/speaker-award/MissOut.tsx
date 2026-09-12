"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "../common/Button";

const REASONS = [
  "Be seen by industry leaders and global speaking icons",
  "Build your brand as an impactful communicator",
  "Step into the national spotlight",
  "Get access to learning, mentorship, and opportunities beyond the award",
] as const;

export default function MissOut() {
  return (
    <section
      id="apply-now"
      className="relative w-full bg-white py-12 md:py-16 lg:py-24 px-4 md:px-6 overflow-hidden scroll-mt-24"
    >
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
            <h2 className="w-full text-[22px] sm:text-[26px] md:text-[28px] lg:text-[36px] xl:text-[40px] uppercase tracking-tight leading-none text-black whitespace-nowrap">
              Don&apos;t miss out! Apply Now.
            </h2>

            <div className="flex items-center justify-start gap-2 mt-3 mb-5 md:mb-6">
              <div className="w-12 h-[3px] bg-[#007CBA] rounded-full" />
              <div className="w-1.5 h-1.5 bg-[#CEAC44] rounded-full" />
            </div>

            <ul className="space-y-3.5 md:space-y-4 w-full max-w-xl">
              {REASONS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-left">
                  <span
                    aria-hidden
                    className="mt-px shrink-0 text-[15px] leading-none"
                  >
                    🌟
                  </span>
                  <p className="text-[14px] sm:text-[15px] leading-[1.65] text-neutral-700 min-w-0">
                    {item}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-6 md:mt-8 flex justify-start w-full">
              <Button
                href="https://rzp.io/rzp/hmb10j3D"
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
              >
                Apply Now
              </Button>
            </div>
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
                  src="/images/carousel/3.webp"
                  alt="Keynote speaker on stage"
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
