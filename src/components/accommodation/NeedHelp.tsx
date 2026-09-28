"use client";

import { motion } from "framer-motion";
import Button from "../common/Button";
import {
  HELP_CONTACT_NAME,
  HELP_CONTACT_PHONE,
  HELP_MAILTO,
  HELP_TEL,
  PSS_EMAIL,
} from "./bookingLinks";

export default function NeedHelp() {
  return (
    <section className="relative w-full bg-[#F5F5F5] px-4 py-12 md:px-6 md:py-16 lg:py-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mx-auto flex max-w-[1400px] flex-col items-center gap-8 text-center lg:flex-row lg:items-center lg:justify-between lg:text-left"
      >
        <div className="max-w-2xl">
          <h2 className="text-[26px] uppercase leading-tight tracking-tight text-black sm:text-[28px] md:text-[32px] lg:text-4xl">
            Need help?
          </h2>
          <div className="mb-4 mt-3 flex items-center justify-center gap-2 lg:justify-start">
            <div className="h-[3px] w-12 rounded-full bg-[#007CBA]" />
            <div className="h-1.5 w-1.5 rounded-full bg-[#CEAC44]" />
          </div>
          <p className="text-[15px] leading-[1.7] text-neutral-800 sm:text-base">
            Email{" "}
            <a
              href={HELP_MAILTO}
              className="font-semibold text-[#007CBA] underline-offset-4 hover:underline"
            >
              {PSS_EMAIL}
            </a>{" "}
            or contact{" "}
            <span className="font-semibold text-black">
              {HELP_CONTACT_NAME}
            </span>{" "}
            at{" "}
            <a
              href={HELP_TEL}
              className="font-semibold text-[#007CBA] underline-offset-4 hover:underline"
            >
              {HELP_CONTACT_PHONE}
            </a>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 lg:shrink-0">
          <Button href={HELP_MAILTO} variant="primary" size="lg">
            Email Us
          </Button>
          <Button href={HELP_TEL} variant="outline" size="lg">
            Call {HELP_CONTACT_NAME.split(" ")[0]}
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
