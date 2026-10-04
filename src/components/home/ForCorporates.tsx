"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "../common/Button";
import { Path } from "@/src/lib/path";

type Pillar = {
  lead: string;
  rest: string;
  body: string;
  bullets?: string[];
};

const pillars: Pillar[] = [
  {
    lead: "You Could Build Connections",
    rest: "Beyond Your Boardroom.",
    body: "Some of the most useful conversations happen when people from different worlds meet. At PSS2027, you'll meet speakers and delegates from different professional backgrounds, industries, disciplines and countries. That creates opportunities for conversations that may not happen within your usual business network.",
    bullets: ["New people.", "New perspectives.", "New possibilities."],
  },
  {
    lead: "You Could Discover the Voice",
    rest: "You Want on Your Next Stage.",
    body: "Every organisation needs voices that can move people. At PSS2027, you can discover speakers who could contribute to:",
    bullets: [
      "Leadership programmes & Townhalls",
      "Learning & Development initiatives",
      "Employee engagement programmes",
    ],
  },
  {
    lead: "You Could Discover an Idea",
    rest: "You Didn't Know You Were Looking For.",
    body: "Step outside the usual corporate echo chamber. Meet thinkers, practitioners, storytellers and subject-matter experts from different industries, disciplines and experiences.",
  },
];

export default function ForCorporates() {
  return (
    <section
      className="relative w-full overflow-hidden py-12 md:py-20 px-4 md:px-8"
      aria-labelledby="for-corporates-heading"
    >
      <Image
        src="/images/corporates-bg.avif"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center"
        aria-hidden
        priority={false}
      />

      <div className="relative z-10 w-full cut-corners [filter:drop-shadow(0_20px_40px_rgba(0,0,0,0.22))] bg-white px-5 py-10 sm:px-8 sm:py-12 md:px-12 md:py-14 lg:px-14 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className=" w-full mx-auto max-w-7xl xl:max-w-[1440px] "
        >
          <div className="mx-auto max-w-4xl text-center">
            <h2
              id="for-corporates-heading"
              className="heading-1 uppercase text-black"
            >
              What Is There For Corporates
            </h2>

            <div className="mt-6 space-y-3">
              <p className="subtitle-2 text-black/85">
                Today, organisations need subject matter experts who can hold an
                audience&apos;s attention. They need voices that can{" "}
                <strong className="font-semibold text-black">
                  communicate ideas, challenge thinking, influence people and
                  move conversations forward.
                </strong>
              </p>
              <p className="subtitle-2 text-black/70">
                PSS2027 gives you an opportunity to discover those voices and
                expose yourself and your team to perspectives beyond your usual
                corporate environment. This could mean for you and your
                organisation:
              </p>
            </div>
          </div>

          <div className="mt-10 md:mt-12 grid grid-cols-1 gap-5 md:gap-6 lg:grid-cols-3">
            {pillars.map((pillar, index) => (
              <motion.article
                key={pillar.lead}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + index * 0.08, duration: 0.45 }}
                className="relative h-full overflow-hidden text-left rounded-[28px] bg-white border border-gray-200 px-5 py-5 sm:px-6 sm:py-6 shadow-[0_8px_28px_rgba(0,0,0,0.06)]"
              >
                <div className="relative z-10">
                  <div className="rounded-2xl bg-black-primary border border-white/10 px-4 py-3.5 sm:px-5 sm:py-4 text-left">
                    <h3 className="text-base md:text-lg font-semibold leading-snug tracking-tight">
                      <span className="text-[#CEAC44]">{pillar.lead}</span>{" "}
                      <span className="text-white">{pillar.rest}</span>
                    </h3>
                  </div>
                  <p className="mt-3 text-[13px] md:text-sm leading-6 text-black/75">
                    {pillar.body}
                  </p>
                  {pillar.bullets && pillar.bullets.length > 0 && (
                    <ul className="mt-3.5 space-y-1.5">
                      {pillar.bullets.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[13px] md:text-sm leading-6 text-black/80"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-primary"
                            aria-hidden
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <Image
                  src="/images/logo2.png"
                  alt=""
                  width={160}
                  height={160}
                  aria-hidden
                  className="pointer-events-none absolute -bottom-3 -right-3 z-0 h-24 w-24 sm:h-28 sm:w-28 object-contain opacity-[0.12]"
                />
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.45 }}
            className="mt-10 md:mt-12 flex justify-center"
          >
            <Button
              href={Path.tickets}
              size="lg"
              className="px-8 uppercase text-[13px]"
            >
              Register for PSS 2027
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
