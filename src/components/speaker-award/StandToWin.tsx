"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

const PRIZES: { key: string; content: ReactNode }[] = [
  {
    key: "speaking-slot",
    content: (
      <>
        A{" "}
        <strong className="font-semibold text-neutral-900">
          5-minute speaking slot
        </strong>{" "}
        at the{" "}
        <strong className="font-semibold text-neutral-900">
          Awards Night of PSS 2027
        </strong>
      </>
    ),
  },
  {
    key: "delegate-pass",
    content: (
      <>
        <strong className="font-semibold text-neutral-900">
          Complimentary delegate pass
        </strong>{" "}
        to{" "}
        <strong className="font-semibold text-neutral-900">PSS 2027</strong>
      </>
    ),
  },
  {
    key: "coaching",
    content: (
      <>
        A{" "}
        <strong className="font-semibold text-neutral-900">
          1:1 coaching session
        </strong>{" "}
        with a senior PSAI speaker{" "}
        <strong className="font-semibold text-neutral-900">
          (worth ₹10,000)
        </strong>
      </>
    ),
  },
  {
    key: "goody-bag",
    content: (
      <>
        <strong className="font-semibold text-neutral-900">
          Specially curated goody bag
        </strong>
      </>
    ),
  },
  {
    key: "masterclass",
    content: (
      <>
        Exclusive invite to a{" "}
        <strong className="font-semibold text-neutral-900">
          members-only PSAI virtual masterclass
        </strong>
      </>
    ),
  },
  {
    key: "chapter",
    content: (
      <>
        Opportunity to{" "}
        <strong className="font-semibold text-neutral-900">
          speak at your nearest PSAI chapter
        </strong>{" "}
        (post screening)
      </>
    ),
  },
  {
    key: "spotlight",
    content: (
      <>
        <strong className="font-semibold text-neutral-900">Spotlight</strong> on{" "}
        <strong className="font-semibold text-neutral-900">
          social media and PSAI channels
        </strong>
      </>
    ),
  },
];

export default function StandToWin() {
  return (
    <section className="relative w-full bg-white py-12 md:py-16 lg:py-24 px-4 md:px-6 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_75%,transparent_100%)] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto">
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
                className="absolute inset-0 -translate-x-2 translate-y-2 rounded-2xl md:rounded-[1.35rem] bg-[#E3C770]/18 pointer-events-none"
              />
              <div className="relative z-10 h-full min-h-[220px] md:min-h-[400px] lg:min-h-[440px] overflow-hidden rounded-2xl md:rounded-[1.35rem] border border-[#E3C770]/30 bg-[#EAEAEA] shadow-[0_16px_36px_rgba(10,11,17,0.08)]">
                <Image
                  src="/images/preview-1.avif"
                  alt="Impactful Speaker Award stage moment"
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
            <h2 className="w-full text-[24px] sm:text-[28px] md:text-[30px] lg:text-[38px] xl:text-5xl uppercase tracking-tight leading-none text-black whitespace-nowrap">
              What you stand to win:
            </h2>

            <div className="flex items-center justify-start gap-2 mt-3 mb-5 md:mb-6">
              <div className="w-12 h-[3px] bg-[#007CBA] rounded-full" />
              <div className="w-1.5 h-1.5 bg-[#CEAC44] rounded-full" />
            </div>

            <ul className="space-y-3.5 md:space-y-4 w-full max-w-xl">
              {PRIZES.map((item) => (
                <li key={item.key} className="flex items-start gap-3 text-left">
                  <span
                    aria-hidden
                    className="mt-px shrink-0 text-[15px] leading-none"
                  >
                    🌟
                  </span>
                  <p className="text-[13px] sm:text-sm md:text-[14px] lg:text-[15px] leading-snug text-neutral-700 min-w-0">
                    {item.content}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
