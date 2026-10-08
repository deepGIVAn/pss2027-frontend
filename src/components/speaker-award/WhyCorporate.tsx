"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "../common/Button";

const BENEFITS = [
  "Build leadership credibility",
  "Strengthen executive presence",
  "Increase professional visibility",
  "Demonstrate thought leadership",
  "Influence through purposeful communication",
  "Gain recognition on a credible speaking platform",
] as const;

export default function WhyCorporate() {
  return (
    <section className="relative w-full bg-[#F4F5F7] py-12 md:py-16 lg:py-24 px-4 md:px-6 overflow-hidden">
      {/* Background grid mask */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800f_1px,transparent_1px),linear-gradient(to_bottom,#8080800f_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_75%,transparent_100%)] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto">
        {/* Main Grid: 2-columns on tablet & desktop */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8 lg:gap-12 xl:gap-16 items-stretch">
          {/* Content Column (Left on md+) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.06, ease: "easeOut" }}
            className="order-2 md:order-1 md:col-span-6 relative z-10 flex flex-col justify-center items-start text-left min-w-0"
          >
            <p className="text-[12px] sm:text-[14px] uppercase text-[#007CBA] font-semibold tracking-wider mb-2">
              For Leaders &amp; CXOs
            </p>

            <h2 className="text-[24px] sm:text-[28px] md:text-[30px] lg:text-[34px] xl:text-[40px] uppercase tracking-tight leading-tight text-black max-w-xl">
              Why should Corporate Leaders enter the PSAI Impactful Speaker Awards 2027?
            </h2>

            {/* Accent divider */}
            <div className="flex items-center justify-start gap-2 mt-3 mb-4 md:mb-5">
              <div className="w-12 h-[3px] bg-[#007CBA] rounded-full" />
              <div className="w-1.5 h-1.5 bg-[#CEAC44] rounded-full" />
            </div>

            {/* Lead description */}
            <div className="space-y-2.5 text-neutral-700 text-sm md:text-[14px] lg:text-[15px] xl:text-base leading-relaxed max-w-xl">
              <p>
                In the corporate world, your expertise matters, and your ability to
                communicate it{" "}
                <strong className="font-semibold text-neutral-900">
                  creates influence
                </strong>
                .
              </p>
              <p>
                The{" "}
                <strong className="font-semibold text-neutral-900">
                  PSAI Impactful Speaker Awards 2027
                </strong>{" "}
                gives leaders, CXOs, entrepreneurs, consultants and professionals a platform to:
              </p>
            </div>

            {/* Benefits List */}
            <ul className="mt-4 space-y-2.5 sm:space-y-3 w-full max-w-xl">
              {BENEFITS.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.05 + index * 0.05,
                    ease: "easeOut",
                  }}
                  className="flex items-start gap-3 text-left"
                >
                  <span
                    aria-hidden
                    className="mt-0.5 shrink-0 text-base leading-none"
                  >
                    ✨
                  </span>
                  <p className="text-[14px] sm:text-[15px] leading-[1.6] text-neutral-800 font-medium min-w-0">
                    {item}
                  </p>
                </motion.li>
              ))}
            </ul>

            {/* In-column Theme Box & CTA: Shown on Mobile (<768px) and Desktop (1024px+), Hidden on Tablet (768px-1023px) */}
            <div className="w-full block md:hidden lg:block">
              {/* Theme Card Box */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: 0.15, ease: "easeOut" }}
                className="relative mt-5 md:mt-6 w-full max-w-xl rounded-xl bg-[#E3C770]/18 border border-[#E3C770]/40 px-5 py-4 sm:px-6 sm:py-5 text-left"
              >
                <p className="text-[11px] sm:text-[12px] md:text-[13px] uppercase text-black/75 font-semibold tracking-wide">
                  Theme 2027
                </p>
                <p className="mt-2 text-[16px] sm:text-[17px] md:text-[18px] lg:text-[19px] leading-snug text-black font-bold">
                  The Voice of Leadership:
                </p>
                <p className="mt-1 text-[15px] sm:text-[16px] md:text-[17px] leading-snug text-neutral-900 font-medium">
                  Communicate with Purpose, Influence with Impact
                </p>
                <p className="mt-2.5 text-xs sm:text-sm text-neutral-700 italic">
                  Your voice can shape ideas, inspire teams and influence change.
                </p>
              </motion.div>

              {/* Call to action message & button */}
              <div className="mt-5 md:mt-6 w-full max-w-xl space-y-3 text-left">
                <div className="flex items-center justify-start gap-2 text-sm sm:text-[15px] font-semibold text-neutral-900">
                  <span>🏆</span>
                  <span>Step forward. Share your voice. Create impact.</span>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-start gap-4">
                  <Button
                    href="https://rzp.io/rzp/hmb10j3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="lg"
                  >
                    Apply Now
                  </Button>
                  <span className="text-xs sm:text-sm text-neutral-500 font-medium">
                    PSAI Impactful Speaker Awards 2027 | Season 3
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Image Column (Right on md+) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="order-1 md:order-2 md:col-span-6 w-full relative z-0 min-w-0 h-full flex items-center"
          >
            <div className="relative mx-auto w-full max-w-xl md:max-w-none aspect-[4/3] md:aspect-auto md:h-full lg:min-h-[500px] pb-2 pr-2">
              <div
                aria-hidden
                className="absolute inset-0 translate-x-2 translate-y-2 rounded-2xl md:rounded-[1.35rem] bg-[#E3C770]/20 pointer-events-none"
              />
              <div className="relative z-10 h-full w-full min-h-[260px] md:min-h-full overflow-hidden rounded-2xl md:rounded-[1.35rem] border border-[#E3C770]/35 bg-[#EAEAEA] shadow-[0_16px_36px_rgba(10,11,17,0.08)]">
                <Image
                  src="/images/carousel/2.webp"
                  alt="Corporate leaders and keynote speakers"
                  fill
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className="object-cover object-center md:object-[8%_25%]"
                  priority={false}
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tablet ONLY (768px - 1023px): Full Width left-aligned bottom container */}
        <div className="hidden md:block lg:hidden mt-8 w-full text-left">
          {/* Theme Card Box (Full Container Width on Tablet) */}
          <div className="w-full rounded-xl bg-[#E3C770]/18 border border-[#E3C770]/40 px-6 py-5 sm:px-7 sm:py-6 text-left shadow-[0_4px_20px_rgba(206,172,68,0.08)]">
            <p className="text-[11px] sm:text-[12px] md:text-[13px] uppercase text-black/75 font-semibold tracking-wide">
              Theme 2027
            </p>
            <p className="mt-2 text-[16px] sm:text-[17px] md:text-[18px] leading-snug text-black font-bold">
              The Voice of Leadership:
            </p>
            <p className="mt-1 text-[15px] sm:text-[16px] md:text-[17px] leading-snug text-neutral-900 font-medium">
              Communicate with Purpose, Influence with Impact
            </p>
            <p className="mt-2.5 text-xs sm:text-sm md:text-[14px] text-neutral-700 italic">
              Your voice can shape ideas, inspire teams and influence change.
            </p>
          </div>

          {/* Call to action & button (Full Container Width on Tablet) */}
          <div className="mt-5 w-full space-y-3 text-left">
            <div className="flex items-center justify-start gap-2 text-sm sm:text-[15px] md:text-base font-semibold text-neutral-900">
              <span className="text-base sm:text-lg">🏆</span>
              <span>Step forward. Share your voice. Create impact.</span>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-start gap-4">
              <Button
                href="https://rzp.io/rzp/hmb10j3D"
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
              >
                Apply Now
              </Button>
              <span className="text-xs sm:text-sm text-neutral-500 font-medium">
                PSAI Impactful Speaker Awards 2027 | Season 3
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
