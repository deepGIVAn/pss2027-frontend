"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AgendaHero() {
  return (
    <section className="relative isolate flex min-h-[560px] w-full items-center justify-center overflow-hidden bg-[#05080c] px-5 pb-16 pt-40 sm:min-h-[620px] md:pb-20 md:pt-48">
      <Image
        src="/images/agenda-hero-mono.webp"
        alt="Audience seated in a conference auditorium"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-black/55" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,0,0,0.68)_0%,rgba(0,0,0,0.38)_38%,rgba(0,0,0,0.54)_70%,#05080c_100%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_35%,rgba(255,255,255,0.07),transparent_58%)]" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <Image
            src="/images/white-logo.webp"
            alt="Professional Speakers Summit 2027, Amplify to Flourish"
            width={360}
            height={180}
            priority
            className="h-auto w-[210px] drop-shadow-[0_8px_28px_rgba(0,0,0,0.6)] sm:w-[270px] md:w-[320px]"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12 }}
          className="mt-5 text-5xl font-semibold uppercase leading-none tracking-[-0.04em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)] sm:text-6xl md:mt-7 md:text-7xl"
        >
          Agenda
        </motion.h1>
        <div className="mt-5 flex items-center gap-2" aria-hidden="true">
          <span className="h-[3px] w-12 rounded-full bg-[#CEAC44]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#00A6E8]" />
        </div>
      </div>
    </section>
  );
}
