"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ImageWithLoader from "../common/ImageWithLoader";

import PillButton from "../common/PillButton";

gsap.registerPlugin(ScrollTrigger);

const panels = [
  {
    year: "2023",
    desc: "Where it all began.",
    bg: "#fafafa",
    text: "#000000",
    image: "/images/journey-2023.jpg",
  },
  {
    year: "2024",
    desc: "The community grew.",
    bg: "#eaeaea",
    text: "#000000",
    image: "/images/journey-2024.jpg",
  },
  {
    year: "2025",
    desc: "The industry took notice.",
    bg: "#d4d4d4",
    text: "#000000",
    image: "/images/journey-2025.jpg",
  },
  {
    year: "2026",
    desc: "The summit became the standard.",
    bg: "#a3a3a3",
    text: "#ffffff",
    image: "/images/journey-2026.jpg",
  },
];

export default function YearsJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const isMobile = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    const wrapper = wrapperRef.current;
    const container = containerRef.current;
    if (!section || !wrapper || !container) return;

    isMobile.current = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      if (!isMobile.current) {
        const scrollTween = gsap.to(container, {
          x: () => -(container.scrollWidth - window.innerWidth),
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            pin: true,
            scrub: 1,
            end: () => "+=" + (container.scrollWidth - window.innerWidth),
            onUpdate: (self) => {
              if (progressRef.current) {
                progressRef.current.style.left = `${self.progress * 100}%`;
              }
            },
          },
        });

        container.querySelectorAll(".journey-image").forEach((img) => {
          gsap.from(img, {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: img,
              containerAnimation: scrollTween,
              scrub: true,
              start: "left right",
              end: "right left",
            },
          });
          gsap.to(img, {
            scale: 1.05,
            ease: "none",
            scrollTrigger: {
              trigger: img,
              containerAnimation: scrollTween,
              scrub: true,
              start: "left right",
              end: "right left",
            },
          });
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="journey" ref={sectionRef} className="relative">
      <div className="bg-white px-6 py-20 text-center md:py-[120px]">
        <p className="mb-4 text-xs font-medium tracking-[0.08em] text-[#6b6b6b] uppercase">
          The Journey So Far
        </p>
        <h2 className="text-[clamp(36px,5vw,64px)] font-light leading-[1.1] tracking-[-0.02em] text-black">
          Five Years. One Legacy.
        </h2>
      </div>

      <div ref={wrapperRef} className="relative overflow-hidden">
        <div ref={containerRef} className="flex flex-col md:w-max md:flex-row">
          {panels.map((panel, i) => (
            <div
              key={i}
              className="flex min-h-[80vh] w-full flex-col items-center justify-center px-8 py-16 md:min-h-screen md:w-screen md:flex-row md:px-16 md:py-0"
              style={{ backgroundColor: panel.bg }}
            >
              <div className="mb-8 max-w-xl flex-1 md:mb-0 md:mr-16">
                <h3
                  className="text-[clamp(64px,12vw,140px)] font-extralight leading-[1] tracking-[-0.03em]"
                  style={{ color: panel.text }}
                >
                  {panel.year}
                </h3>
                <p
                  className="mt-4 text-lg leading-[1.6]"
                  style={{
                    color:
                      panel.text === "#000000"
                        ? "#6b6b6b"
                        : "rgba(255,255,255,0.8)",
                  }}
                >
                  {panel.desc}
                </p>
              </div>
              <div className="max-w-xl flex-1">
                <div className="overflow-hidden rounded">
                  <ImageWithLoader
                    src={panel.image}
                    alt={`PSS ${panel.year}`}
                    fill
                    className="journey-image object-cover"
                    containerClassName="w-full relative aspect-[16/10]"
                  />
                </div>
              </div>
            </div>
          ))}

          <div
            className="relative flex min-h-[80vh] w-full flex-col items-center justify-center overflow-hidden px-8 text-center md:min-h-screen md:w-screen"
            style={{ backgroundColor: "#0a0a0a" }}
          >
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at center, color-mix(in srgb, var(--blue-primary) 14%, transparent) 0%, transparent 60%)",
              }}
            />
            <div className="relative z-10">
              <h3 className="text-[clamp(64px,12vw,140px)] font-extralight leading-[1] tracking-[-0.03em] text-white">
                202<span className="text-blue-primary">7</span>
              </h3>
              <h4 className="mt-6 text-[clamp(24px,3vw,40px)] font-light leading-[1.2] tracking-[-0.01em] text-white">
                PROFESSIONAL SPEAKERS SUMMIT
              </h4>
              <p className="mt-4 text-xs font-medium tracking-[0.08em] text-[#999999] uppercase">
                NEW DELHI · 9 — 10 JANUARY
              </p>
              <div className="mt-8">
                <PillButton
                  onClick={() => {
                    document
                      .querySelector("#inquiry")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Register Your Interest
                </PillButton>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute right-0 bottom-8 left-0 hidden px-16 md:block">
          <div className="relative h-0.5 w-full bg-[#2a2a2a]">
            <div
              ref={progressRef}
              className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-primary"
              style={{ left: "0%" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
