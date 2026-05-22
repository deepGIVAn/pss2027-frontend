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

  return (
    <section className="w-full bg-white">
      <div className="relative w-full">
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

        {/* Info Box */}
        <div className="absolute right-[15%] top-1/2 -translate-y-1/2 z-10 w-full max-w-[420px] bg-white rounded-[32px] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
          <h5 className="text-[22px] font-light text-black/45 leading-tight mb-0.5">
            The Venue
          </h5>

          <h2 className="text-[32px] font-regular text-black leading-tight mb-6">
            Holiday Inn New Delhi
          </h2>
          
          <p className="text-black/90 text-[15px] leading-[1.6] mb-4">
            A former crematorium turned cultural center. Indoor stages, outdoor spaces, and the atmosphere of a design festival, not a corporate conference.
          </p>
           <div className="space-y-4">
            <div className="border-t border-dotted border-[#D1D1D1] w-full" />
            
            <div className="space-y-1">
              <p className="text-[18px] font-regular text-black">
                Mayur Vihar Noida, an IHG Hotel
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
              Google Maps
            </Button>
          </div>
        </div>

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
