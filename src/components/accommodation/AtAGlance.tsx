"use client";

import { motion } from "framer-motion";
import ImageWithLoader from "../common/ImageWithLoader";

type Day = {
  id: string;
  verticalLabel: string;
  phaseText?: string;
  image?: string;
  date: string;
  events: string[];
  bgGradient: string;
  textColorClass: string;
};

const BLUE_GRADIENT = "from-[#5199BE] via-[#93D9EB] to-[#C9F8FB]";
const GOLD_GRADIENT = "from-[#CEAC43] via-[#F0DD8F] to-[#FAEEB6]";

const DAYS: Day[] = [
  {
    id: "pre-summit",
    verticalLabel: "PRE",
    phaseText: "SUMMIT",
    date: "8th January 2027",
    events: ["Meet & Greet Bash"],
    bgGradient: BLUE_GRADIENT,
    textColorClass: "text-[#0082BD]",
  },
  {
    id: "day-1",
    verticalLabel: "DAY",
    image: "/images/01.png",
    date: "9th January 2027",
    events: ["Summit", "Gala Dinner & Awards Night"],
    bgGradient: GOLD_GRADIENT,
    textColorClass: "text-[#947221]",
  },
  {
    id: "day-2",
    verticalLabel: "DAY",
    image: "/images/02.png",
    date: "10th January 2027",
    events: ["Summit"],
    bgGradient: `${BLUE_GRADIENT} lg:from-[#CEAC43] lg:via-[#F0DD8F] lg:to-[#FAEEB6]`,
    textColorClass: "text-[#0082BD] lg:text-[#947221]",
  },
  {
    id: "post-summit",
    verticalLabel: "POST",
    phaseText: "SUMMIT",
    date: "11th January 2027",
    events: ["See Delhi in a Day (optional)", "A Masterclass is being planned"],
    bgGradient: `${GOLD_GRADIENT} lg:from-[#5199BE] lg:via-[#93D9EB] lg:to-[#C9F8FB]`,
    textColorClass: "text-[#947221] lg:text-[#0082BD]",
  },
];

function DayCard({ day }: { day: Day }) {
  const isSingle = day.events.length === 1;

  return (
    <div
      className={`relative flex flex-row items-stretch w-full min-h-[150px] md:min-h-[170px] bg-gradient-to-r ${day.bgGradient} overflow-hidden gap-6 md:gap-10 py-5 md:py-6`}
    >
      <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full bg-white z-10" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full bg-white z-10" />

      <div className="flex shrink-0 items-center justify-start pl-6 md:pl-10 pr-2 py-2 md:py-0 w-[110px] md:w-[140px] lg:w-[160px]">
        <div className="flex items-center justify-start gap-3 md:gap-4">
          <span
            className={`text-white/70 font-unbounded font-semibold uppercase select-none [writing-mode:vertical-lr] rotate-180 leading-none whitespace-nowrap ${
              day.phaseText ? "text-[15px] md:text-[24px]" : "text-[20px] md:text-[32px]"
            }`}
          >
            {day.verticalLabel}
          </span>
          {day.phaseText ? (
            <span className="text-white text-[15px] md:text-[24px] font-unbounded font-bold uppercase select-none [writing-mode:vertical-lr] rotate-180 leading-none whitespace-nowrap">
              {day.phaseText}
            </span>
          ) : (
            <ImageWithLoader
              src={day.image!}
              alt={day.id}
              width={130}
              height={130}
              useSkeleton={false}
              className="h-[70px] md:h-[130px] w-auto object-contain select-none"
              style={{ width: "auto" }}
            />
          )}
        </div>
      </div>

      <div className="px-3 md:px-6 pr-6 md:pr-10 flex-1 flex flex-col justify-center">
        {isSingle && (
          <span
            className={`text-[10px] md:text-xs tracking-wider uppercase block mb-1 ${day.textColorClass}`}
          >
            {day.events[0]}
          </span>
        )}
        <h3
          className={`text-lg md:text-lg font-semibold leading-none uppercase tracking-tight ${day.textColorClass}`}
        >
          {day.date}
        </h3>

        {!isSingle && (
          <div className="flex flex-col gap-2.5 mt-4">
            {day.events.map((event) => (
              <span
                key={event}
                className={`text-xs md:text-[13px] font-semibold tracking-wider uppercase block border-t border-black/5 pt-2 first:border-t-0 first:pt-0 ${day.textColorClass}`}
              >
                {event}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function AtAGlance() {
  return (
    <section className="relative w-full overflow-hidden bg-white px-4 py-12 md:px-6 md:py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mx-auto mb-12 max-w-3xl text-center md:mb-16"
        >
          <h2 className="text-3xl md:text-5xl leading-tight tracking-tight uppercase text-black">
            PSS 2027 – At a glance
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          {DAYS.map((day) => (
            <DayCard key={day.id} day={day} />
          ))}
        </div>
      </div>
    </section>
  );
}
