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
    quote: "This platform is absolutely amazing! It has helped us scale our operations efficiently.",
    name: "John Doe",
    role: "Software Engineer",
    company: "TechCorp",
    image: "/images/dummy-1.jpg",
  },
  {
    id: 2,
    quote: "A game-changer for our team's productivity. The UI is incredibly clean and intuitive.",
    name: "Jane Smith",
    role: "Product Manager",
    company: "InnovateLtd",
    image: "/images/dummy-2.jpg",
  },
  {
    id: 3,
    quote: "The attention to detail and smooth user experience makes it a joy to use every day.",
    name: "Michael Johnson",
    role: "UX Designer",
    company: "DesignStudio",
    image: "/images/dummy-1.jpg",
  },
  {
    id: 4,
    quote: "Highly recommended for any business looking to streamline their workflow and collaboration.",
    name: "Sarah Williams",
    role: "Marketing Director",
    company: "GrowthCo",
    image: "/images/dummy-2.jpg",
  },
  {
    id: 5,
    quote: "Incredible support and top-notch features. It has exceeded our expectations in every way.",
    name: "David Brown",
    role: "CEO",
    company: "LaunchPad",
    image: "/images/dummy-1.jpg",
  },
];

export default function Testimonial() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [active, setActive] = useState(0);

  return (
    <section className="relative w-full pb-28 bg-black-primary overflow-hidden -mt-px">
      {/* Cinematic Golden Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[radial-gradient(circle,rgba(227,199,112,0.04)_0%,rgba(0,0,0,0)_70%)] blur-[100px] pointer-events-none z-0" />

      <div className="mx-auto w-full max-w-[1440px] px-6 relative z-10">
        {/* Subtitle & Title */}
        <div className="flex flex-col items-center text-center mb-12 md:mb-16">
          <h2 className="heading-1 text-white uppercase">
            PSS Pulse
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
            className="!overflow-visible testimonial-swiper"
          >
            {testimonials.map((item, idx) => {
              const isSlideActive = idx === active;
              return (
                <SwiperSlide key={item.id} className="transition-opacity duration-100 py-6 px-4 md:px-6 relative flex flex-col">
                  
                  {/* Exact Golden Dot Grid Pattern Placement behind the white card */}
                  <div
                    className="absolute pointer-events-none text-[#EBD07F]/35 rounded-2xl"
                    style={{
                      zIndex: 0,
                      top: "2.5rem",
                      left: "2.5rem",
                      right: "0.25rem",
                      bottom: "0.25rem",
                      backgroundImage: "radial-gradient(currentColor 1.5px, transparent 1.5px)",
                      backgroundSize: "10px 10px",
                      backgroundPosition: "bottom right",
                    }}
                  />

                  <motion.div
                    initial={{ opacity: 0.8, scale: 0.98 }}
                    animate={{
                      opacity: isSlideActive ? 1 : 1,
                      scale: isSlideActive ? 1 : 1,
                    }}
                    transition={{ duration: 0.1 }}
                    className="relative overflow-hidden bg-white border border-gray-300 rounded-xl p-2 md:p-4 flex flex-col md:flex-row items-center md:items-stretch gap-6 md:gap-8 shadow-[0_15px_40px_rgba(0,0,0,0.03)] min-h-[220px] group z-10 flex-1"
                  >
                    {/* Brand watermark background pattern */}
                    <div className="absolute right-0 md:-right-10 bottom-4 w-[120px] h-[120px] md:w-[240px] md:h-[100px] opacity-[0.1] group-hover:opacity-[0.5] transition-opacity duration-100 pointer-events-none select-none z-0">
                      <Image
                        src="/images/logo2.png"
                        alt=""
                        fill
                        className="object-contain"
                        unoptimized
                      />
                    </div>

                    <div className="absolute w-16 h-16 bg-[#CEAC44] top-0 right-0 translate-x-1/2 -translate-y-1/2 rotate-[45deg]">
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
                    isActive ? "w-6 bg-[#CEAC44]" : "w-2 bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>

      <style jsx global>{`
        .testimonial-swiper.swiper {
          overflow: visible !important;
        }
        .testimonial-swiper .swiper-wrapper {
          display: flex !important;
          align-items: stretch !important;
        }
        .testimonial-swiper .swiper-slide {
          height: auto !important;
          display: flex !important;
          flex-direction: column !important;
        }
      `}</style>
    </section>
  );
}
