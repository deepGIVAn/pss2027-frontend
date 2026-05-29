"use client";

import React, { useState } from "react";
import Button from "../common/Button";

export default function TwoDaysTransformation() {
  const [isExpanded, setIsExpanded] = useState(false);

  const day1Phases = [
    {
      phase: "01",
      image: "/images/01.png",
      verticalLabel: "DAY ",
      subtitle: "Registration & Welcome Coffee",
      date: (
        <>
          January 9, 2027
        </>
      ),
      bgGradient: "from-[#5199BE] via-[#93D9EB] to-[#C9F8FB]",
      themeColor: "#0082BD",
      keyMoments: "Lorem",
      outcome: "Lorem",
    },
    {
      phase: "02",
      image: "/images/01.png",
      verticalLabel: "DAY",
      subtitle: "Opening Keynote: The Future of Professional Speaking",
      date: (
        <>
          January 9, 2027
        </>
      ),
      bgGradient: "from-[#CEAC43] via-[#F0DD8F] to-[#FAEEB6]",
      themeColor: "#947221",
      keyMoments: "Lorem",
      outcome: "Lorem",
    },
    {
      phase: "05",
      image: "/images/01.png",
      verticalLabel: "DAY",
      subtitle: "Breakout Masterclass Session 1",
      date: (
        <>
          January 9, 2027
        </>
      ),
      bgGradient: "from-[#5199BE] via-[#93D9EB] to-[#C9F8FB]",
      themeColor: "#0082BD",
      keyMoments: "Lorem",
      outcome: "Lorem",
    },
  ];

  const day2Phases = [
    {
      phase: "03",
      image: "/images/02.png",
      verticalLabel: "DAY",
      subtitle: "Morning Yoga & Networking",
      date: (
        <>
          January 10, 2027
        </>
      ),
      bgGradient: "from-[#CEAC43] via-[#F0DD8F] to-[#FAEEB6]",
      themeColor: "#947221",
      keyMoments: "Lorem",
      outcome: "Lorem",
    },
    {
      phase: "04",
      image: "/images/02.png",
      verticalLabel: "DAY",
      subtitle: "Keynote: The Art of Commanding the Stage",
      date: (
        <>
          January 10, 2027
        </>
      ),
      bgGradient: "from-[#5199BE] via-[#93D9EB] to-[#C9F8FB]",
      themeColor: "#0082BD",
      keyMoments: "Lorem",
      outcome: "Lorem",
    },
    {
      phase: "06",
      image: "/images/02.png",
      verticalLabel: "DAY",
      subtitle: "Breakout Masterclass Session 2",
      date: (
        <>
          January 10, 2027
        </>
      ),
      bgGradient: "from-[#CEAC43] via-[#F0DD8F] to-[#FAEEB6]",
      themeColor: "#947221",
      keyMoments: "Lorem",
      outcome: "Lorem",
    },
  ];

  const renderPhaseCard = (item: any, isBlurred: boolean = false) => (
    <div
      key={item.phase}
      className={`flex flex-col md:flex-row items-stretch w-full min-h-[220px] md:h-[180px] bg-gradient-to-r ${
        item.bgGradient
      } border-none shadow-none overflow-hidden gap-4 md:gap-6 transition-all duration-500 ${
        isBlurred ? "opacity-45 select-none pointer-events-none" : ""
      }`}
    >
      {/* Left Area (Phase Label & Number) */}
      <div className="flex shrink-0 items-center justify-start px-6 py-6 md:py-0 w-full md:w-[150px] lg:w-[180px]">
        <div className="flex items-center gap-4">
          <span className="text-white/70 text-xs md:text-[40px] font-unbounded font-semibold uppercase select-none [writing-mode:vertical-lr] rotate-180 leading-none whitespace-nowrap">
            {item.verticalLabel}
          </span>
          <img
            src={item.image}
            alt={item.phase}
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = "/images/01.png";
            }}
            className="h-[80px] md:h-[180px] w-auto object-contain select-none"
          />
        </div>
      </div>

      {/* Right Info Area */}
      <div className="p-6 md:p-8 flex-1 flex flex-col justify-center">
        <div>
          <span
            className="text-xs md:text-sm font-light tracking-wider uppercase block mb-4"
            style={{ color: item.themeColor }}
          >
            {item.subtitle}
          </span>
          <h3
            className="text-xl md:text-xl font-semibold leading-none mt-2 uppercase tracking-tight"
            style={{ color: item.themeColor }}
          >
            {item.date}
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-6">
          <div>
            <span
              className="text-[12px] font-semibold tracking-wider uppercase block"
              style={{ color: item.themeColor }}
            >
              KEY MOMENTS
            </span>
            <p className="text-xs md:text-[12px] font-regular mt-1 text-neutral-800">
              {item.keyMoments}
            </p>
          </div>
          <div>
            <span
              className="text-[12px] font-semibold tracking-wider uppercase block"
              style={{ color: item.themeColor }}
            >
              OUTCOME
            </span>
            <p className="text-xs md:text-[12px] font-regular mt-1 text-neutral-800">
              {item.outcome}
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section id="programme" className="w-full bg-[#F6F6F6] pt-16 pb-48 md:pt-24 md:pb-80 px-4 md:px-16">
      <div className="max-w-[1400px] mx-auto">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <h2 className="text-3xl md:text-5xl leading-tight tracking-tight uppercase">
            Two Days.
            <br />
            One Transformation.
          </h2>
          <div className="mt-4">
            <p className="text-sm md:text-base leading-relaxed text-neutral-500 max-w-3xl mx-auto font-medium">
              A carefully curated two-day journey designed to level up every aspect of your speaking career.
            </p>
          </div>
        </div>

        {/* Column Grid (Day 1 on Left, Day 2 on Right) */}
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            {/* Day 1 Column - first two phases */}
            <div className="flex flex-col gap-6">
              {day1Phases.slice(0, 2).map((phase) => renderPhaseCard(phase))}
            </div>

            {/* Day 2 Column - first two phases */}
            <div className="flex flex-col gap-6">
              {day2Phases.slice(0, 2).map((phase) => renderPhaseCard(phase))}
            </div>
          </div>

          {/* Faded/Blurry Row containing 3rd set of cards */}
          <div className="relative mt-2 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
              {/* Phase 5 */}
              <div>{renderPhaseCard(day1Phases[2], !isExpanded)}</div>
              {/* Phase 6 */}
              <div>{renderPhaseCard(day2Phases[2], !isExpanded)}</div>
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
