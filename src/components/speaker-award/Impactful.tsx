"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "../common/Button";

export default function Impactful() {
  return (
    <section className="relative w-full bg-white py-12 md:py-16 lg:py-24 px-4 md:px-6 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_75%,transparent_100%)] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-[72px] xl:gap-[90px] items-stretch">
          {/* Content — left from md */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.06, ease: "easeOut" }}
            className="order-2 md:order-1 md:col-span-6 relative z-10 flex flex-col justify-center items-start text-left min-w-0"
          >
            <h2 className="text-[26px] sm:text-[28px] md:text-[30px] lg:text-[38px] xl:text-5xl uppercase tracking-tight leading-tight text-black max-w-xl">
              What is the Impactful Speaker Award?
            </h2>

            <div className="flex items-center justify-start gap-2 mt-3 mb-4 md:mb-5">
              <div className="w-12 h-[3px] bg-[#007CBA] rounded-full" />
              <div className="w-1.5 h-1.5 bg-[#CEAC44] rounded-full" />
            </div>

            <div className="space-y-2.5 lg:space-y-3 text-neutral-700 text-sm md:text-[14px] lg:text-[15px] xl:text-base leading-relaxed max-w-xl">
              <p>Every idea begins with a voice.</p>
              <p>
                And when voices come together, they{" "}
                <strong className="font-semibold text-neutral-900">
                  ignite a movement
                </strong>
                .
              </p>
              <p>
                The{" "}
                <strong className="font-semibold text-neutral-900">
                  Impactful Speaker Awards
                </strong>{" "}
                - an initiative by the{" "}
                <strong className="font-semibold text-neutral-900">
                  Professional Speakers Association of India (PSAI)
                </strong>{" "}
                celebrates the art of speaking that inspires{" "}
                <strong className="font-semibold text-neutral-900">
                  real change
                </strong>
                .
              </p>
              <p>
                This is{" "}
                <strong className="font-semibold text-neutral-900">
                  India&apos;s only speaking award
                </strong>{" "}
                that recognizes thought leaders -{" "}
                <strong className="font-semibold text-neutral-900">
                  speakers, coaches, trainers, entrepreneurs, corporate leaders,
                  consultants
                </strong>{" "}
                who are using their voice to make a{" "}
                <strong className="font-semibold text-neutral-900">
                  real difference
                </strong>
                .
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: 0.12, ease: "easeOut" }}
              className="relative mt-5 md:mt-6 w-full max-w-xl rounded-[6px] bg-[#E3C770]/16 px-5 py-5 sm:px-6 sm:py-6"
            >
              <p className="text-[11px] sm:text-[12px] md:text-sm uppercase text-black/70 font-medium">
                This year&apos;s theme
              </p>
              <p className="mt-3 text-[17px] sm:text-[18px] md:text-[19px] lg:text-[20px] leading-snug text-black font-semibold">
                The Voice of Leadership:
              </p>
              <p className="mt-1.5 text-[16px] sm:text-[17px] md:text-[18px] leading-snug text-black">
                Communicate with Purpose, Influence with Impact
              </p>
            </motion.div>

            <div className="mt-5 md:mt-6 flex justify-start w-full">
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

          {/* Image — right from md; top on mobile */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="order-1 md:order-2 md:col-span-6 w-full relative z-0 min-w-0 h-full"
          >
            <div className="relative mx-auto w-full max-w-xl md:max-w-none aspect-[4/3] md:aspect-auto md:h-full md:min-h-full pb-2 pr-2">
              <div
                aria-hidden
                className="absolute inset-0 translate-x-2 translate-y-2 rounded-2xl md:rounded-[1.35rem] bg-[#E3C770]/18 pointer-events-none"
              />
              <div className="relative z-10 h-full min-h-[220px] md:min-h-[280px] lg:min-h-0 overflow-hidden rounded-2xl md:rounded-[1.35rem] border border-[#E3C770]/30 bg-[#EAEAEA] shadow-[0_16px_36px_rgba(10,11,17,0.08)]">
                <Image
                  src="/images/preview.avif"
                  alt="Impactful Speaker Award trophies"
                  fill
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className="object-cover object-center"
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
