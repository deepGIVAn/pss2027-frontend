"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { useMemo, useRef, useState } from "react";

import "swiper/css";

export default function JourneySoFar() {
  const slides = useMemo(
    () => [
      "/images/journey1.jpeg",
      "/images/journey2.jpeg",
      "/images/journey3.jpeg",
      "/images/journey4.jpeg",
    ],
    []
  );

  const swiperRef = useRef<SwiperType | null>(null);
  const [active, setActive] = useState(0);

  return (
    <section className="w-full bg-white">
      <div className="relative w-full">
        <Swiper
          slidesPerView={1}
          loop
          centeredSlides
          onSwiper={(s) => {
            swiperRef.current = s;
            setActive(s.realIndex ?? 0);
          }}
          onSlideChange={(s) => setActive(s.realIndex ?? 0)}
          className="w-full"
        >
          {slides.map((src) => (
            <SwiperSlide key={src}>
              <div className="relative w-full h-screen bg-black/5">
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

        <div className="absolute inset-x-0 bottom-3 flex justify-center w-full z-[1]">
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
    </section>
  );
}
