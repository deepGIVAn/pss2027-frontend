"use client";

import React, { useState } from "react";
import Button from "../common/Button";

export default function TwoDaysTransformation() {
  const [isExpanded, setIsExpanded] = useState(false);

  const phases = [
    {
      phase: "01",
      image: "/images/01.png",
      verticalLabel: "DAY",
      subtitle: "Meet & Greet Bash*",
      date: (
        <>
          8th January 2027
        </>
      ),
      bgGradient: "from-[#5199BE] via-[#93D9EB] to-[#C9F8FB]",
      textColorClass: "text-[#0082BD]",
      Time: "6:30 pm onwards",
      note: "Not included in Summit Ticket",
    },
    {
      phase: "02",
      image: "/images/02.png",
      verticalLabel: "DAY",
      date: (
        <>
           9th January 2027
        </>
      ),
      bgGradient: "from-[#CEAC43] via-[#F0DD8F] to-[#FAEEB6]",
      textColorClass: "text-[#947221]",
      events: [
        { subtitle: "Summit Day-1", Time: "9:00 am – 5:30 pm" },
        { subtitle: "Gala Dinner & Awards Night", Time: "6:30 pm – 9:00 pm" }
      ],
      note: "Included in Summit Ticket",
    },
    {
      phase: "03",
      image: "/images/03.png",
      verticalLabel: "DAY",
      subtitle: "Summit Day-2",
      date: (
        <>
          10th January 2027
        </>
      ),
      bgGradient: "from-[#5199BE] via-[#93D9EB] to-[#C9F8FB] lg:from-[#CEAC43] lg:via-[#F0DD8F] lg:to-[#FAEEB6]",
      textColorClass: "text-[#0082BD] lg:text-[#947221]",
      Time: "9:00 am – 5:30 pm",
      note: "Included in Summit Ticket",
    },
    {
      phase: "04",
      image: "/images/04.png",
      verticalLabel: "DAY",
      subtitle: "Delhi in a Day*",
      date: (
        <>
          11th January 2027
        </>
      ),
      bgGradient: "from-[#CEAC43] via-[#F0DD8F] to-[#FAEEB6] lg:from-[#5199BE] lg:via-[#93D9EB] lg:to-[#C9F8FB]",
      textColorClass: "text-[#947221] lg:text-[#0082BD]",
      Time: "",
      note: "Not included in Summit Ticket",
    },
    {
      phase: "05",
      image: "/images/05.png",
      verticalLabel: "DAY",
      subtitle: "Keynote: The Art of Commanding the Stage",
      date: (
        <>
          12th January 2027
        </>
      ),
      bgGradient: "from-[#5199BE] via-[#93D9EB] to-[#C9F8FB]",
      textColorClass: "text-[#0082BD]",
      Time: "11:30 am – 1:00 pm",
    },
    {
      phase: "06",
      image: "/images/06.png",
      verticalLabel: "DAY",
      subtitle: "Breakout Masterclass Session 2",
      date: (
        <>
          13th January 2027
        </>
      ),
      bgGradient: "from-[#CEAC43] via-[#F0DD8F] to-[#FAEEB6]",
      textColorClass: "text-[#947221]",
      Time: "2:00 pm – 3:30 pm",
    },
  ];

  const renderPhaseCard = (item: any, isBlurred: boolean = false) => (
    <div
      key={item.phase}
      className={`relative flex flex-row items-stretch w-full min-h-[130px] md:min-h-[140px] md:h-auto bg-gradient-to-r ${
        item.bgGradient
      } border-none shadow-none overflow-hidden gap-6 md:gap-10 transition-all duration-500 py-2 md:py-0 ${
        isBlurred ? "opacity-45 select-none pointer-events-none" : ""
      }`}
    >
      {/* Ticket-style Left & Right Cutout Notches */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#F6F6F6] z-10 shadow-[inner_0_0_8px_rgba(0,0,0,0.1)]" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#F6F6F6] z-10 shadow-[inner_0_0_8px_rgba(0,0,0,0.1)]" />

      {/* Left Area (Phase Label & Number) */}
      <div className="flex shrink-0 items-center justify-start pl-6 md:pl-10 pr-2 py-2 md:py-0 w-[110px] md:w-[140px] lg:w-[160px]">
        <div className="flex items-center justify-start gap-3 md:gap-4">
          <span className="text-white/70 text-[20px] md:text-[32px] font-unbounded font-semibold uppercase select-none [writing-mode:vertical-lr] rotate-180 leading-none whitespace-nowrap">
            {item.verticalLabel}
          </span>
          <img
            src={item.image}
            alt={item.phase}
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = "/images/01.png";
            }}
            className="h-[70px] md:h-[130px] w-auto object-contain select-none"
          />
        </div>
      </div>

      {/* Right Info Area */}
      <div className="p-3 md:p-6 pr-6 md:pr-10 flex-1 flex flex-col justify-between">
        <div className="flex-1 flex flex-col justify-center">
          <div>
            {!item.events && (
              <span
                className={`text-[10px] md:text-xs tracking-wider uppercase block mb-1 ${item.textColorClass}`}
              >
                {item.subtitle}
              </span>
            )}
            <h3
              className={`text-lg md:text-lg font-semibold leading-none uppercase tracking-tight ${item.textColorClass}`}
            >
              {item.date}
            </h3>
          </div>

          {item.events ? (
            <div className="flex flex-col gap-2.5 mt-4">
              {item.events.map((evt: any, idx: number) => (
                <div key={idx} className="flex flex-col md:grid md:grid-cols-[2.3fr_1fr] gap-1 md:gap-4 border-t border-black/5 pt-2 first:border-t-0 first:pt-0">
                  <div>
                    <span
                      className={`text-xs md:text-[13px] font-semibold tracking-wider uppercase block ${item.textColorClass}`}
                    >
                      {evt.subtitle}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-[10px] md:text-[11px] font-semibold tracking-wider uppercase ${item.textColorClass}`}
                    >
                      TIME:
                    </span>
                    <span className="text-xs md:text-[13px] font-regular text-neutral-800 whitespace-nowrap">
                      {evt.Time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-4">
              <div className="flex items-center gap-1.5">
                <span
                  className={`text-[10px] md:text-[11px] font-semibold tracking-wider uppercase ${item.textColorClass}`}
                >
                  TIME:
                </span>
                <span className="text-xs md:text-[13px] font-regular text-neutral-800 whitespace-nowrap">
                  {item.Time || "9:00 am – 5:30 pm"}
                </span>
              </div>
            </div>
          )}
        </div>

        {item.note && (
          <div className="mt-3 pt-2 border-t border-black/5 flex items-center">
            <span className={`text-[9px] md:text-[10px] font-semibold tracking-wider uppercase ${item.textColorClass} opacity-85`}>
              * {item.note}
            </span>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <section id="programme" className="w-full bg-[#F6F6F6] pt-16 pb-60 md:pt-24 md:pb-[30.5rem] px-4 md:px-6">
      <div className="max-w-[1400px] mx-auto">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-16 md:mb-20">
          <h2 className="text-3xl md:text-5xl leading-tight tracking-tight uppercase">
            Two Days.
            <br />
            One Transformation.
          </h2>
          <div className="mt-4">
            {/* <p className="text-sm md:text-base leading-relaxed text-neutral-500 max-w-4xl mx-auto font-medium">
              Packed with keynotes, masterclasses, a gala night, and the conversations you've been waiting to have.
            </p> */}
          </div>
        </div>

        {/* Unified 2-Column Grid */}
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            {phases.slice(0, 4).map((phase) => renderPhaseCard(phase))}
          </div>

          {/* Faded/Blurry Row containing 3rd set of cards */}
          <div className="relative mt-2 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
              {phases.slice(4).map((phase) => renderPhaseCard(phase, !isExpanded))}
            </div>

            {/* White Gradient Fade & Center View All Button */}
            {!isExpanded && (
              <div className="absolute inset-0 bg-gradient-to-t from-[#F6F6F6] via-[#F6F6F6]/80 to-transparent flex items-end justify-center pb-6 z-20">
                <Button
                  onClick={() => setIsExpanded(true)}
                  className="px-8"
                >
                  View All
                </Button>
              </div>
            )}
          </div>

          {/* Centered Show Less Button when Expanded */}
          {isExpanded && (
            <div className="flex justify-center mt-6">
              <Button
                onClick={() => setIsExpanded(false)}
                className="px-8 py-3.5 border-2 border-[#0082BD] hover:bg-[#0082BD]/5 text-[#0082BD] font-bold text-sm tracking-widest uppercase rounded-full transition-all duration-300 cursor-pointer"
              >
                Show Less
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
