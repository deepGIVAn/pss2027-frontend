"use client";

import { motion } from "framer-motion";
import ImageWithLoader from "../common/ImageWithLoader";
import { useState } from "react";
import { IconPlayerPlay, IconPlayerPlayFilled } from "@tabler/icons-react";

type Talk = {
  id: string;
  title: string;
  speaker: string;
  thumbnail: string;
  /** Hero / video poster shown when this talk is selected */
  posterSrc: string;
};

const talks: Talk[] = [
  {
    id: "1",
    title: "Don't Trust the Process",
    speaker: "Jenny Wen, Anthropic",
    thumbnail: "/images/logo.png",
    posterSrc: "/images/pss2026.jpg",
  },
  {
    id: "2",
    title: "The Craft of Process Design",
    speaker: "Collin Whitehead",
    thumbnail: "/images/speakers/2.png",
    posterSrc: "/images/expect-masterclass.jpg",
  },
  {
    id: "3",  
    title: "When Designers Ship Code",
    speaker: "Emmet Connolly, Intercom",
    thumbnail: "/images/speakers/4.png",
    posterSrc: "/images/journey1.avif",
  },
];

export default function AboutSummit() {
  const [activeId, setActiveId] = useState(talks[0].id);
  const active = talks.find((t) => t.id === activeId) ?? talks[0];

  return (
    <section className="w-full bg-white text-black">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-20 md:py-28">
        <h2 className="text-xl md:text-5xl font-regular leading-[58px] tracking-tight text-center uppercase">
          PAST PSS EVENTS
        </h2>

        <div className="mt-10 overflow-hidden max-w-4xl mx-auto rounded-2xl bg-zinc-900 shadow-[0_24px_80px_rgba(0,0,0,0.18)] md:mt-14 md:rounded-3xl">
          <div className="flex flex-col lg:flex-row">
            <aside className="flex w-full flex-col gap-4 border-b border-white/10 p-3 sm:p-4 lg:w-[min(100%,320px)] lg:border-b-0 lg:border-r lg:border-white/10">
              {talks.map((talk) => {
                const isActive = talk.id === activeId;
                return (
                  <motion.button
                    key={talk.id}
                    type="button"
                    onClick={() => setActiveId(talk.id)}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ type: "spring", stiffness: 520, damping: 32 }}
                    className={`flex w-full items-start gap-2.5 rounded-xl p-3 text-left transition-colors sm:gap-4 sm:p-3.5 ${
                      isActive
                        ? "bg-white text-black shadow-sm"
                        : "bg-transparent text-white hover:bg-white/5"
                    }`}
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md bg-black/30 sm:h-16 sm:w-16">
                      <ImageWithLoader
                        src={talk.thumbnail}
                        alt=""
                        fill
                        sizes="64px"
                        variant="dark"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-sm font-semibold leading-snug tracking-tight ${
                          isActive ? "text-black" : "text-white"
                        }`}
                      >
                        {talk.title}
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        <p
                          className={`truncate text-xs ${
                            isActive ? "text-black/55" : "text-white/55"
                          }`}
                        >
                          {talk.speaker}
                        </p>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </aside>

            <div className="relative min-h-[180px] flex-1 lg:min-h-0">
              <ImageWithLoader
                key={active.id}
                src={active.posterSrc}
                alt=""
                fill
                priority={active.id === talks[0].id}
                useSkeleton={active.id !== talks[0].id}
                sizes="(max-width: 1024px) 100vw, 75vw"
                variant="dark"
                className="object-cover rounded-[15px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/35 to-black/30" aria-hidden />

              <div className="relative flex h-full flex-col items-center justify-center px-6 py-10">
                <div className="flex flex-col items-center gap-4 text-center text-white">
                  <motion.button
                    type="button"
                    aria-label={`Play ${active.title}`}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 400, damping: 22 }}
                    className="mt-2 flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition outline-none hover:bg-white/30 focus-visible:ring-2 focus-visible:ring-white/60"
                  >
                    <IconPlayerPlayFilled className="h-5 w-5 shrink-0 translate-x-[1px] text-white" aria-hidden stroke={1.75} />
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
