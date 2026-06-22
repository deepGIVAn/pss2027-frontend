"use client";

import ImageWithLoader from "../common/ImageWithLoader";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay } from "swiper/modules";
import { useCallback, useMemo, useRef, useState } from "react";
import Button from "../common/Button";
import { useSwiperAutoplayInView } from "@/src/lib/useSwiperAutoplayInView";

import "swiper/css";

const SLIDES = [
  "/images/journey2.avif",
  "/images/journey1.avif",
  "/images/journey3.avif",
  "/images/journey4.avif",
  "/images/journey5.avif",
  "/images/journey6.avif",
  "/images/journey7.avif",
] as const;

function getAdjacentIndices(current: number, length: number) {
  return new Set([
    current,
    (current + 1) % length,
    (current - 1 + length) % length,
  ]);
}

export default function JourneySoFar() {
  const sectionRef = useRef<HTMLElement>(null);
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [active, setActive] = useState(0);
  const [activeTab, setActiveTab] = useState<"venue" | "stay">("venue");
  const [heroReady, setHeroReady] = useState(false);
  const [slidesToLoad, setSlidesToLoad] = useState(() =>
    getAdjacentIndices(0, SLIDES.length)
  );

  useSwiperAutoplayInView(sectionRef, swiper);

  const slides = useMemo(() => [...SLIDES], []);

  const markSlidesForLoad = useCallback((index: number) => {
    setSlidesToLoad((prev) => {
      const next = getAdjacentIndices(index, SLIDES.length);
      const updated = new Set([...prev, ...next]);
      if (updated.size === prev.size) {
        return prev;
      }
      return updated;
    });
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-[#181D20] md:bg-white">
      <div className="relative w-full flex flex-col md:block">
        {/* Swiper Slider Wrapper */}
        <div className="relative w-full h-[50vh] md:h-screen bg-neutral-200">
          <Swiper
            modules={[Autoplay]}
            autoplay={
              heroReady
                ? {
                    delay: 4000,
                    disableOnInteraction: false,
                  }
                : false
            }
            slidesPerView={1}
            loop
            centeredSlides
            touchStartPreventDefault={false}
            touchAngle={30}
            threshold={15}
            onSwiper={(s) => {
              setSwiper(s);
              const idx = s.realIndex ?? 0;
              setActive(idx);
              markSlidesForLoad(idx);
            }}
            onSlideChange={(s) => {
              const idx = s.realIndex ?? 0;
              setActive(idx);
              markSlidesForLoad(idx);
            }}
            className="w-full h-full"
          >
            {slides.map((src, idx) => (
              <SwiperSlide key={src}>
                <div className="relative w-full h-full bg-neutral-200">
                  {slidesToLoad.has(idx) ? (
                    <ImageWithLoader
                      src={src}
                      alt="Holiday Inn venue"
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1440px) 75vw, 1200px"
                      className="object-cover"
                      priority={idx === 0}
                      fetchPriority={idx === 0 ? "high" : "auto"}
                      useSkeleton={false}
                      onLoad={
                        idx === 0
                          ? () => {
                              setHeroReady(true);
                            }
                          : undefined
                      }
                    />
                  ) : null}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Dots Indicator inside the Slider on Mobile/Desktop */}
          <div className="absolute inset-x-0 bottom-4 flex justify-center w-full z-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-black/45 px-3 py-2 backdrop-blur-md">
              {slides.map((_, idx) => {
                const isActive = idx === active;
                return (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}`}
                    aria-current={isActive}
                    onClick={() => swiper?.slideToLoop(idx)}
                    className={`h-2 w-2 rounded-full transition-colors ${
                      isActive ? "bg-white" : "bg-white/35 hover:bg-white/55"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="relative md:absolute mx-auto md:mx-0 md:right-[15%] md:top-1/2 md:-translate-y-1/2 z-10 w-[calc(100%-48px)] md:w-full max-w-[420px] bg-white rounded-[32px] p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.1)] my-10 md:my-0">
          <div className="flex p-1 bg-gray-50 rounded-full border border-gray-100 mb-6">
            <button
              type="button"
              onClick={() => setActiveTab("venue")}
              className={`flex-1 py-2.5 text-[16px] transition-all rounded-full text-center uppercase ${
                activeTab === "venue"
                  ? "bg-blue-primary text-white font-medium shadow-sm"
                  : "text-black"
              }`}
            >
              Venue
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("stay")}
              className={`flex-1 py-2.5 text-[16px] transition-all rounded-full text-center uppercase ${
                activeTab === "stay"
                  ? "bg-blue-primary text-white font-medium shadow-sm"
                  : "text-black"
              }`}
            >
              Stay
            </button>
          </div>

          {activeTab === "venue" ? (
            <>
              <h2 className="text-[32px] font-regular text-black leading-tight mb-4">
                Holiday Inn New Delhi
              </h2>
              <p className="text-black/90 text-[15px] leading-[1.6] mb-6">
                PSS 2027 is being hosted at Holiday Inn, a premium IHG five-star
                property, featuring a 5,000 sq. ft. conference hall and a 2,500
                sq. ft. pre-function area designed for meaningful conversations
                before and after every session. Conveniently located with easy
                access from both the airport and railway station.
              </p>
            </>
          ) : (
            <p className="text-black/90 text-[15px] leading-[1.6] mb-6">
              Rooms are available at the venue at exclusive delegate rates, so
              you are never far from the action, the people, or the next
              conversation.
            </p>
          )}

          <div className="space-y-4">
            <div className="border-t border-dotted border-[#D1D1D1] w-full" />

            <div className="space-y-1">
              <p className="text-[18px] font-regular text-black">
                Mayur Vihar Delhi, an IHG Hotel
              </p>
              <p className="text-[14px] text-[#757575]">110091, New Delhi</p>
            </div>

            <div className="border-t border-dotted border-[#D1D1D1] w-full" />

            <Button
              type="button"
              variant="primary"
              size="md"
              fullWidth
              className="px-8 py-3.5 text-[15px] font-light shadow-md hover:shadow-lg"
            >
              Google Maps
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
