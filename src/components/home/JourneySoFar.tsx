"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay } from "swiper/modules";
import { useMemo, useRef, useState } from "react";
import Button from "../common/Button";

import "swiper/css";

export default function JourneySoFar() {
  const slides = useMemo(
    () => [
      "/images/journey2.jpeg",
      "/images/journey1.jpeg",
      "/images/journey3.jpeg",
      "/images/journey4.jpeg",
    ],
    []
  );

  const swiperRef = useRef<SwiperType | null>(null);
  const [active, setActive] = useState(0);
  const [activeTab, setActiveTab] = useState<"venue" | "stay">("venue");

  return (
    <section className="w-full bg-[#181D20] md:bg-white">
      <div className="relative w-full flex flex-col md:block">
        {/* Swiper Slider Wrapper */}
        <div className="relative w-full h-[50vh] md:h-screen">
          <Swiper
            modules={[Autoplay]}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
            }}
            slidesPerView={1}
            loop
            centeredSlides
            onSwiper={(s) => {
              swiperRef.current = s;
              setActive(s.realIndex ?? 0);
            }}
            onSlideChange={(s) => setActive(s.realIndex ?? 0)}
            className="w-full h-full"
          >
            {slides.map((src) => (
              <SwiperSlide key={src}>
                <div className="relative w-full h-full bg-black/5">
                  <Image
                    src={src}
                    alt="Journey so far"
                    fill
                    sizes="100vw"
                    className="object-cover"
                    priority={src === "/images/journey1.png"}
                    unoptimized={true}
                  />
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
                    onClick={() => swiperRef.current?.slideToLoop(idx)}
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
          <div className="flex gap-6 border-b border-gray-100 mb-6">
              <button
                type="button"
                onClick={() => setActiveTab("venue")}
                className={`pb-3 text-[20px] font-light transition-all relative ${
                  activeTab === "venue"
                    ? "text-black font-medium"
                    : "text-black/45 hover:text-black/60"
                }`}
              >
                Venue
                {activeTab === "venue" && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-black rounded-full" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("stay")}
                className={`pb-3 text-[20px] font-light transition-all relative ${
                  activeTab === "stay"
                    ? "text-black font-medium"
                    : "text-black/45 hover:text-black/60"
                }`}
              >
                Stay
                {activeTab === "stay" && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-black rounded-full" />
                )}
              </button>
            </div>

            {activeTab === "venue" ? (
              <>
                <h2 className="text-[32px] font-regular text-black leading-tight mb-4">
                  Holiday Inn New Delhi
                </h2>
                <p className="text-black/90 text-[15px] leading-[1.6] mb-6">
                  PSS 2027 is being hosted at Holiday Inn, a premium IHG five-star property, featuring a 5,000 sq. ft. conference hall and a 2,500 sq. ft. pre-function area designed for meaningful conversations before and after every session. Conveniently located with easy access from both the airport and railway station.
                </p>
              </>
            ) : (
              <>
                <h2 className="text-[32px] font-regular text-black leading-tight mb-4">
                  Holiday Inn New Delhi
                </h2>
                <p className="text-black/90 text-[15px] leading-[1.6] mb-6">
                  Rooms are available at the venue at exclusive delegate rates, so you are never far from the action, the people, or the next conversation.
                </p>
              </>
            )
            }

            <div className="space-y-4">
              <div className="border-t border-dotted border-[#D1D1D1] w-full" />
              
              <div className="space-y-1">
                <p className="text-[18px] font-regular text-black">
                  Mayur Vihar Delhi, an IHG Hotel
                </p>
                <p className="text-[14px] text-[#757575]">
                  110091, New Delhi
                </p>
              </div>

              <div className="border-t border-dotted border-[#D1D1D1] w-full" />

              <Button
                type="button"
                variant="primary"
                size="md"
                fullWidth
                className="px-8 py-3.5 text-[15px] font-light shadow-md hover:shadow-lg"
              >
                {activeTab === "venue" ? "Google Maps" : "Book Stay"}
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }
