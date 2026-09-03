"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { IconCalendar, IconMapPin } from "@tabler/icons-react";

type SpeakerSlide = {
  id: string;
  name: string;
  thumbName?: string;
  imageSrc: string;
  thumbSrc: string;
  country: string;
  flagSrc: string;
  date: string;
  location: string;
  description: string;
  highlight: string;
  /** When true, highlight renders on its own line under the description */
  highlightSeparate?: boolean;
  bgColor: string;
  accent: string;
  accentSoft: string;
  glowColor: string;
  /** Progress ring on active thumbnail; falls back to accent */
  progressColor?: string;
  highlightFrom: string;
  highlightVia: string;
  highlightTo: string;
  imageClassName?: string;
  imageWrapClassName?: string;
};

const SLIDE_MS = 6000;

const SPEAKERS: SpeakerSlide[] = [
  {
    id: "maria-franzoni",
    name: "Maria Franzoni",
    imageSrc: "/images/maria_franzoni.avif",
    thumbSrc: "/images/maria_franzoni.avif",
    country: "United Kingdom",
    flagSrc: "/images/flags/flag-of-the-united-kingdom.png",
    date: "9-10th JAN 2027",
    location: "New Delhi",
    description: "FORMER INTERNATIONAL SPEAKER BUREAU OWNER AND AGENT,",
    highlight: "AUTHOR OF THE BOOKABILITY FORMULA™",
    bgColor: "#000000",
    accent: "#CEAC44",
    accentSoft: "rgba(206, 172, 68, 0.4)",
    glowColor: "rgba(206, 172, 68, 0.85)",
    highlightFrom: "#E3C770",
    highlightVia: "#F5E2A3",
    highlightTo: "#E3C770",
    imageClassName:
      "object-contain object-bottom lg:object-[10%_bottom] xl:object-[20%_bottom] scale-100 lg:scale-95 xl:scale-105 origin-bottom",
  },
  {
    id: "eytan-segev",
    name: "Eytan Segev, CSP",
    thumbName: "Eytan Segev",
    imageSrc: "/images/eytan.webp",
    thumbSrc: "/images/eytan.webp",
    country: "Israel",
    flagSrc: "/images/flags/flag-of-israel.png",
    date: "9-10th JAN 2027",
    location: "New Delhi",
    description: "READ THE FACE. READ THE PERSON. READ THE ROOM.",
    highlight: "The Human Intelligence Advantage in an AI World",
    highlightSeparate: true,
    bgColor: "#000000",
    accent: "#4BA3F7",
    accentSoft: "rgba(75, 163, 247, 0.4)",
    glowColor: "rgba(75, 163, 247, 0.85)",
    highlightFrom: "#7EC8FF",
    highlightVia: "#B8E0FF",
    highlightTo: "#4BA3F7",
    imageClassName:
      "object-contain object-bottom origin-bottom scale-[1.3] sm:scale-100 translate-y-1 sm:translate-y-0 translate-x-2.5 sm:translate-x-0 lg:object-[10%_bottom] xl:object-[15%_bottom] lg:scale-95 xl:scale-100 lg:-translate-x-16 xl:-translate-x-20",
  },
  {
    id: "nick-jonsson",
    name: "Nick Jonsson",
    imageSrc: "/images/nick3.webp",
    thumbSrc: "/images/nick3.webp",
    country: "Singapore",
    flagSrc: "/images/flags/flag-of-singapore.png",
    date: "9-10th JAN 2027",
    location: "New Delhi",
    description: "The Vulnerability and Connection Expert",
    highlight:
      "International Keynote Speaker, Bestselling Author, Executive Coach, Counsellor and Psychotherapist",
    highlightSeparate: true,
    bgColor: "#000000",
    accent: "#9B8DC4",
    accentSoft: "rgba(235, 231, 245, 0.45)",
    glowColor: "rgba(235, 231, 245, 0.9)",
    progressColor: "#9B8DC4",
    highlightFrom: "#ebe7f5",
    highlightVia: "#F5F2FB",
    highlightTo: "#C8BEDD",
    imageClassName:
      "object-cover object-top origin-top scale-[1.12] sm:scale-110 lg:scale-[1.16] -translate-y-3 sm:-translate-y-5 lg:-translate-y-10 transition-transform duration-500",
    imageWrapClassName:
      "absolute inset-0 lg:inset-y-0 lg:left-8 xl:left-12 lg:right-auto lg:w-[48%] xl:w-[46%] [mask-image:linear-gradient(to_bottom,black_70%,transparent_98%)] [-webkit-mask-image:linear-gradient(to_bottom,black_70%,transparent_98%)]",
  },
];

function SpeakerThumb({
  src,
  alt,
  label,
  accent,
  active,
  progress,
  onClick,
}: {
  src: string;
  alt: string;
  label?: string;
  accent: string;
  active: boolean;
  progress: number;
  onClick: () => void;
}) {
  const size = 100;
  const stroke = 2;
  const gap = 1.25;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - (active ? progress : 0));
  const photoInset = `${((stroke + gap) / size) * 100}%`;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Show ${alt}`}
      aria-current={active}
      className="group flex shrink-0 w-[7.5rem] sm:w-[6.75rem] md:w-[7rem] lg:w-[7.5rem] flex-col items-center gap-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 transition-transform hover:scale-105"
    >
      <span className="relative block w-[7.5rem] h-[7.5rem] sm:w-[6.75rem] sm:h-[6.75rem] md:w-[7rem] md:h-[7rem] lg:w-[7.5rem] lg:h-[7.5rem]">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="absolute inset-0 h-full w-full -rotate-90"
          aria-hidden
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={active ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.14)"}
            strokeWidth={stroke}
          />
          {active && (
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={accent}
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
            />
          )}
        </svg>
        <span
          className="absolute overflow-hidden rounded-full bg-[#1a1a1a]"
          style={{ inset: photoInset }}
        >
          <Image
            src={src}
            alt=""
            fill
            sizes="(max-width: 640px) 120px, (max-width: 1024px) 112px, 120px"
            className="object-cover object-[center_12%]"
          />
        </span>
      </span>
      <span
        className={`w-full text-center text-[11px] sm:text-xs font-semibold leading-tight tracking-wide uppercase line-clamp-2 ${
          active ? "text-white" : "text-white/55 group-hover:text-white/80"
        }`}
      >
        {label ?? alt}
      </span>
    </button>
  );
}

export default function NewSpeaker() {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const progressRef = useRef(0);

  const speaker = SPEAKERS[index];
  const carouselPaused = paused;

  const goTo = useCallback((i: number) => {
    setIndex(i);
    progressRef.current = 0;
    setProgress(0);
  }, []);

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % SPEAKERS.length);
    progressRef.current = 0;
    setProgress(0);
  }, []);

  useEffect(() => {
    if (carouselPaused || SPEAKERS.length < 2) return;

    let frame = 0;
    const startedAt = performance.now() - progressRef.current * SLIDE_MS;

    const tick = (now: number) => {
      const next = Math.min(1, (now - startedAt) / SLIDE_MS);
      progressRef.current = next;
      setProgress(next);
      if (next >= 1) {
        goNext();
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [index, carouselPaused, goNext]);

  return (
    <section id="speakers" className="w-full bg-black-primary text-white pt-12 md:pt-16 px-4 md:px-6">
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-6 md:mb-10">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="heading-1 uppercase">SPEAKERS AT PSS 2027</h2>
          </div>
        </div>

        {SPEAKERS.length > 1 && (
          <div className="mb-4 md:mb-6 flex items-center justify-center gap-2.5 sm:gap-4 md:gap-5 max-w-full overflow-x-auto py-1 px-1">
            {SPEAKERS.map((s, i) => (
              <SpeakerThumb
                key={s.id}
                src={s.thumbSrc}
                alt={s.name}
                label={s.thumbName ?? s.name}
                accent={SPEAKERS[index].progressColor ?? SPEAKERS[index].accent}
                active={i === index}
                progress={progress}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        )}

        <div
          className="relative w-full rounded-[24px] overflow-hidden min-h-[380px] sm:min-h-[440px] md:min-h-[600px] flex flex-col justify-between"
          style={{ backgroundColor: speaker.bgColor }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="absolute inset-0 z-0" key={speaker.id}>
            <div className={speaker.imageWrapClassName || "absolute inset-0"}>
              <Image
                src={speaker.imageSrc}
                alt={speaker.name}
                fill
                priority={index === 0}
                className={speaker.imageClassName}
              />
            </div>
            <div
              className="absolute bottom-0 left-0 right-0 h-[140px] sm:h-[200px] z-10 pointer-events-none"
              style={{
                background: `radial-gradient(ellipse 80% 100% at 50% 100%, ${speaker.glowColor} 0%, ${speaker.accentSoft} 45%, transparent 100%)`,
              }}
            />
          </div>

          <div className="sm:hidden absolute top-4 right-4 z-30 inline-flex items-center overflow-hidden rounded-[2px] bg-white">
            <Image
              src={speaker.flagSrc}
              alt={speaker.country}
              width={40}
              height={28}
              unoptimized
              className="object-cover"
            />
          </div>

          <div className="absolute inset-0 z-20 flex flex-col justify-end lg:justify-center items-center lg:items-end p-6 sm:p-8 md:p-10 lg:p-12 xl:p-16 pointer-events-none">
            <div className="pointer-events-auto select-text w-full max-w-sm sm:max-w-md lg:max-w-md xl:max-w-xl flex flex-col items-center text-center lg:mr-4 xl:mr-8">
              <div className="hidden sm:inline-flex mb-3 md:mb-4 items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-black font-semibold text-xs sm:text-sm tracking-wide shadow-md">
                <Image
                  src={speaker.flagSrc}
                  alt={speaker.country}
                  width={30}
                  height={25}
                  className="object-cover rounded-[2px]"
                />
                <span>{speaker.country}</span>
              </div>

              <h2 className="text-2xl sm:text-4xl lg:text-4xl xl:text-6xl font-bold uppercase tracking-tight text-white drop-shadow-md leading-tight">
                {speaker.name}
              </h2>

              <p className="mt-2 md:mt-3 text-[11px] sm:text-xs lg:text-sm xl:text-base font-semibold tracking-[0.18em] text-neutral-200 uppercase drop-shadow-sm leading-relaxed">
                {speaker.description}
                {!speaker.highlightSeparate && (
                  <>
                    {" "}
                    <span
                      className="font-semibold text-transparent bg-clip-text"
                      style={{
                        backgroundImage: `linear-gradient(to right, ${speaker.highlightFrom}, ${speaker.highlightVia}, ${speaker.highlightTo})`,
                      }}
                    >
                      {speaker.highlight}
                    </span>
                  </>
                )}
              </p>
              {speaker.highlightSeparate && (
                <p
                  className="mt-2 text-[11px] sm:text-xs lg:text-sm xl:text-base font-semibold tracking-[0.12em] drop-shadow-sm leading-relaxed text-transparent bg-clip-text"
                  style={{
                    backgroundImage: `linear-gradient(to right, ${speaker.highlightFrom}, ${speaker.highlightVia}, ${speaker.highlightTo})`,
                  }}
                >
                  {speaker.highlight}
                </p>
              )}

              <div className="mt-3 sm:mt-4 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm md:text-base font-medium text-white/90">
                <div
                  className="flex items-center gap-1.5 sm:gap-2 bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full border"
                  style={{ borderColor: `${speaker.accent}55` }}
                >
                  <IconCalendar
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    style={{ color: speaker.accent }}
                  />
                  <span>{speaker.date}</span>
                </div>
                <div
                  className="flex items-center gap-1.5 sm:gap-2 bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full border"
                  style={{ borderColor: `${speaker.accent}55` }}
                >
                  <IconMapPin
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    style={{ color: speaker.accent }}
                  />
                  <span>{speaker.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
