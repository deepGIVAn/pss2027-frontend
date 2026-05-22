"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";

// Import Swiper styles
import "swiper/css";

interface TestimonialData {
  id: number;
  quote: string;
  name: string;
  role: string;
  company: string;
  image: string;
}

const testimonials: TestimonialData[] = [
  {
    id: 1,
    quote: "Life has shifted in many ways... I had never felt more alive!",
    name: "Waleska Cerpa",
    role: "Trainer & Financial Coach",
    company: "Mindvalley",
    image: "/images/speakers/13.png",
  },
  {
    id: 2,
    quote: "Mindvalley has been a university where I grew up and let it happen.",
    name: "Jennifer Partridge",
    role: "Founder",
    company: "Dream Awake Tap",
    image: "/images/speakers/11.png",
  },
  {
    id: 3,
    quote: "The energy and caliber of speakers is unmatched. PSS is the ultimate destination for the speaking industry.",
    name: "Mithyll Dave",
    role: "Brand Alchemist",
    company: "sevdesk",
    image: "/images/speakers/2.png",
  },
  {
    id: 4,
    quote: "I've gained invaluable insights and made life-long connections that have completely transformed my business.",
    name: "Eugene Seah",
    role: "Certified Speaking Professional",
    company: "Notion",
    image: "/images/speakers/7.png",
  },
  {
    id: 5,
    quote: "A breathtaking experience of pure inspiration. It completely shifts your mindset on what is possible.",
    name: "Elena Polunchukova",
    role: "Conscious Leadership Expert",
    company: "Figma",
    image: "/images/speakers/8.png",
  },
];

export default function Testimonial() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [active, setActive] = useState(0);

  return (
    <section className="w-full py-20 md:py-28 overflow-hidden">
      <div className="mx-auto w-full max-w-[1440px] px-6">
        {/* Subtitle & Title */}
        <div className="flex flex-col items-center text-center mb-12 md:mb-16">
          {/* <span className="subtitle-1 mb-3">TESTIMONIALS</span> */}
         <h2 className="text-3xl md:text-5xl font-regular leading-tight tracking-tight text-black uppercase">
            VOICES OF TRANSFORMATION
          </h2>
        </div> 

        {/* Carousel Container */}
        <div className="relative w-full max-w-5xl mx-auto px-4">
          <Swiper
            modules={[Autoplay]}
            slidesPerView={1}
            spaceBetween={8}
            loop={true}
            centeredSlides={true}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              768: {
                slidesPerView: 1.2,
                spaceBetween: 6,
              },
              1024: {
                slidesPerView: 1.2,
                spaceBetween: 8,
              },
            }}
            onSwiper={(s) => {
              swiperRef.current = s;
              setActive(s.realIndex ?? 0);
            }}
            onSlideChange={(s) => setActive(s.realIndex ?? 0)}
            className="!overflow-visible"
          >
            {testimonials.map((item, idx) => {
              const isSlideActive = idx === active;
              return (
                <SwiperSlide key={item.id} className="transition-opacity duration-100">
                  <motion.div
                    initial={{ opacity: 0.8, scale: 0.98 }}
                    animate={{
                      opacity: isSlideActive ? 1 : 1,
                      scale: isSlideActive ? 1 : 0.96,
                    }}
                    transition={{ duration: 0.1 }}
                    className="relative overflow-hidden bg-white border border-gray-300 rounded-xl p-2 md:p-4 flex flex-col md:flex-row items-center md:items-stretch gap-6 md:gap-8 shadow-[0_15px_40px_rgba(0,0,0,0.03)] min-h-[220px] group"
                  >
                    {/* Brand watermark background pattern */}
                    <div className="absolute -right-10 bottom-4 w-[180px] h-[180px] md:w-[240px] md:h-[100px] opacity-[0.1] group-hover:opacity-[0.5] transition-opacity duration-100 pointer-events-none select-none z-0">
                      <Image
                        src="/images/logo2.png"
                        alt=""
                        fill
                        className="object-contain"
                        unoptimized
                      />
                    </div>

                    <div className="absolute w-16 h-16 bg-[#0A2947] top-0 right-0 translate-x-1/2 -translate-y-1/2 rotate-[45deg]">
                    </div>

                    {/* Left: Speaker Image */}
                    <div className="relative w-24 h-24 md:w-50 md:h-50 rounded-2xl bg-[#0A0B11] shrink-0 overflow-hidden shadow-sm z-10">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 96px, 128px"
                      />
                    </div>

                    {/* Middle: Brand accent line */}
                    {/* On mobile, it's a horizontal line. On desktop, it's a vertical line. */}
                    <div className="w-12 h-[3px] md:w-[3px] md:h-auto brand-accent-line rounded-full shrink-0 z-10 self-center md:self-stretch" />

                    {/* Right: Content */}
                    <div className="flex flex-col justify-center flex-1 text-center md:text-left z-10 max-w-xl">
                      <blockquote className="text-lg md:text-[22px] font-medium leading-relaxed text-black/90 tracking-tight">
                        “{item.quote}”
                      </blockquote>
                      
                      <div className="mt-5">
                        <cite className="not-italic text-sm font-semibold text-black/90 block">
                          {item.name}
                        </cite>
                        <span className="text-xs text-[#757575] mt-0.5 block">
                          {item.role}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </SwiperSlide>
              );
            })}
          </Swiper>

          {/* Dots Pagination */}
          <div className="flex justify-center items-center gap-2.5 mt-10">
            {testimonials.map((_, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Go to testimonial slide ${idx + 1}`}
                  aria-current={isActive}
                  onClick={() => swiperRef.current?.slideToLoop(idx)}
                  className={`h-2 rounded-full transition-all duration-100 ${
                    isActive ? "w-6 bg-[#007CBA]" : "w-2 bg-gray-300 hover:bg-gray-400"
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
