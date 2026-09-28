"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay } from "swiper/modules";
import { useRef, useState } from "react";
import Button from "../common/Button";
import { useSwiperAutoplayInView } from "@/src/lib/useSwiperAutoplayInView";
import { PSS_EMAIL, ROOM_PARTNER_MAILTO } from "./bookingLinks";

const SLIDES = [
  { src: "/images/journey7.avif", alt: "Guest room" },
  { src: "/images/journey6.avif", alt: "Guest room" },
  { src: "/images/journey3.avif", alt: "Pool" },
  { src: "/images/journey1.avif", alt: "Lobby" },
  { src: "/images/journey2.avif", alt: "Restaurant" },
  { src: "/images/journey4.avif", alt: "Live kitchen" },
  { src: "/images/journey5.avif", alt: "Ballroom" },
] as const;

const RULES = [
  "Rooms are available on a double occupancy basis only.",
  "Book the complete room together with your room partner.",
  "The same rate applies to both single & double occupancy.",
] as const;

export default function RoomSharing() {
  const sectionRef = useRef<HTMLElement>(null);
  const [swiper, setSwiper] = useState<SwiperType | null>(null);
  const [active, setActive] = useState(0);

  useSwiperAutoplayInView(sectionRef, swiper);

  return (
    <section ref={sectionRef} className="w-full bg-[#181D20] md:bg-white">
      <div className="relative flex w-full flex-col md:block">
        <div className="relative h-[50vh] w-full bg-neutral-900 md:h-screen md:min-h-[700px]">
          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            slidesPerView={1}
            loop
            touchStartPreventDefault={false}
            touchAngle={30}
            threshold={15}
            onSwiper={(s) => {
              setSwiper(s);
              setActive(s.realIndex ?? 0);
            }}
            onSlideChange={(s) => setActive(s.realIndex ?? 0)}
            className="h-full w-full"
          >
            {SLIDES.map((slide, idx) => (
              <SwiperSlide key={slide.src}>
                <div className="relative h-full w-full">
                  <Image
                    src={slide.src}
                    alt={`Holiday Inn Mayur Vihar: ${slide.alt}`}
                    fill
                    unoptimized
                    loading={idx === 0 ? "eager" : "lazy"}
                    className="object-cover"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="absolute inset-x-0 bottom-4 z-10 flex w-full justify-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-black/45 px-3 py-2 backdrop-blur-md">
              {SLIDES.map((slide, idx) => {
                const isActive = idx === active;
                return (
                  <button
                    key={slide.src}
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

        <div className="relative z-10 mx-auto my-10 w-[calc(100%-48px)] max-w-[420px] rounded-[32px] bg-white p-8 shadow-[0_20px_50px_rgba(0,0,0,0.1)] md:absolute md:right-[8%] md:top-1/2 md:mx-0 md:my-0 md:w-full md:-translate-y-1/2 md:p-10 lg:right-[12%] xl:right-[15%]">
          <h2 className="mb-5 text-[32px] font-normal leading-tight text-black">
            Room Sharing
          </h2>

          <ul className="space-y-3">
            {RULES.map((rule) => (
              <li
                key={rule}
                className="flex items-start gap-2.5 text-[15px] leading-[1.6] text-black/90"
              >
                <span
                  aria-hidden
                  className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-primary"
                />
                {rule}
              </li>
            ))}
          </ul>

          <div className="my-5 w-full border-t border-dotted border-[#D1D1D1]" />

          <div className="space-y-1">
            <p className="text-[18px] font-normal text-black">
              Looking for a room partner?
            </p>
            <p className="text-[14px] text-[#757575]">
              Email{" "}
              <a
                href={ROOM_PARTNER_MAILTO}
                className="font-medium text-blue-primary underline-offset-4 hover:underline"
              >
                {PSS_EMAIL}
              </a>
            </p>
          </div>

          <div className="my-5 w-full border-t border-dotted border-[#D1D1D1]" />

          <Button
            href={ROOM_PARTNER_MAILTO}
            variant="primary"
            size="md"
            fullWidth
            className="px-8 py-3.5 text-[15px] font-light shadow-md hover:shadow-lg"
          >
            Email Us
          </Button>
        </div>
      </div>
    </section>
  );
}
