"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "../common/Button";
import {
  BOOKING_MAILTO,
  BOOKING_SUBJECT,
  PSS_EMAIL,
  RESERVATIONS_EMAIL,
} from "./bookingLinks";

const DETAILS = [
  "Name (as per passport)",
  "Address",
  "Nationality",
  "Check-in & check-out dates (number of nights)",
  "Mode of payment",
] as const;

export default function HowToBook() {
  return (
    <section
      id="how-to-book"
      className="relative w-full bg-[#F6F6F6] py-12 md:py-16 lg:py-24 px-4 md:px-6 overflow-hidden scroll-mt-24"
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
                className="absolute inset-0 -translate-x-2 translate-y-2 rounded-2xl md:rounded-[1.35rem] bg-[#E3C770]/25 pointer-events-none"
              />
              <div className="relative z-10 h-full min-h-[220px] md:min-h-[400px] lg:min-h-[440px] overflow-hidden rounded-2xl md:rounded-[1.35rem] border border-[#E3C770]/30 bg-[#EAEAEA] shadow-[0_16px_36px_rgba(10,11,17,0.08)]">
                <Image
                  src="/images/journey1.avif"
                  alt="Lobby at Holiday Inn Mayur Vihar"
                  fill
                  unoptimized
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
            <h2 className="text-[28px] sm:text-[30px] md:text-[32px] lg:text-[40px] xl:text-5xl uppercase tracking-tight leading-tight text-black max-w-xl">
              How to book
            </h2>

            <div className="flex items-center justify-start gap-2 mt-3 mb-5 md:mb-6">
              <div className="w-12 h-[3px] bg-[#007CBA] rounded-full" />
              <div className="w-1.5 h-1.5 bg-[#CEAC44] rounded-full" />
            </div>

            <p className="text-[15px] sm:text-base leading-[1.7] text-neutral-800 max-w-xl">
              Email{" "}
              <a
                href={BOOKING_MAILTO}
                className="font-semibold text-[#007CBA] break-all underline-offset-4 hover:underline"
              >
                {RESERVATIONS_EMAIL}
              </a>{" "}
              and cc{" "}
              <a
                href={`mailto:${PSS_EMAIL}`}
                className="font-semibold text-[#007CBA] underline-offset-4 hover:underline"
              >
                {PSS_EMAIL}
              </a>
            </p>

            <p className="mt-5 md:mt-6 text-[15px] sm:text-base leading-[1.7] text-neutral-800 max-w-xl">
              <span className="font-semibold text-black">Subject:</span>{" "}
              {BOOKING_SUBJECT}
            </p>

            <p className="mt-5 md:mt-6 text-[15px] sm:text-base font-semibold text-black max-w-xl">
              Include:
            </p>

            <ul className="mt-3 space-y-2.5 w-full max-w-xl">
              {DETAILS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[15px] sm:text-base leading-[1.7] text-neutral-800"
                >
                  <span
                    aria-hidden
                    className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#007CBA]"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.4, delay: 0.35, ease: "easeOut" }}
              className="mt-6 md:mt-8 flex justify-start w-full"
            >
              <Button href={BOOKING_MAILTO} variant="primary" size="lg">
                Email Reservations
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
