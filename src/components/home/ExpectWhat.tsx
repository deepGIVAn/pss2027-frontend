"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { EffectCoverflow, Navigation } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";

type ExpectCard = {
  title: string;
  description: string;
  image: string;
};

const cards: ExpectCard[] = [
  {
    title: "Book Launches & Displays",
    description: "Where ideas find their permanent form",
    image: "/images/pss/55.avif",
  },
  {
    title: "Networking That Matters",
    description: "Connections that outlast the event",
    image: "/images/pss/66.avif",
  },
  {
    title: "Transformative Keynotes",
    description: "Ideas that reshape how you think about speaking",
    image: "/images/pss/11.avif",
  },
  {
    title: "Breakout Masterclasses",
    description: "Hands-on learning from the best in the world",
    image: "/images/pss/22.avif",
  },
  {
    title: "Panel Conversations",
    description: "Real dialogue between industry leaders",
    image: "/images/pss/33.avif",
  },
  {
    title: "Awards & Gala Night",
    description: "Celebrating excellence on and off the stage",
    image: "/images/pss/44.avif",
  },
];

const stats = [
  { value: "15+", label: "GLOBAL SPEAKER EXPERTS" },
  { value: "10+", label: "COUNTRIES REPRESENTED" },
  { value: "2", label: "DAYS OF IMMERSION" },
  { value: "500+", label: "DELEGATES EXPECTED" },
] as const;

const cardContainer = {
  rest: {
    y: 0,
    boxShadow: "0 12px 40px rgba(0,0,0,0.08)",
  },
  hover: {
    y: -1,
    boxShadow: "0 28px 56px rgba(0,0,0,0.14)",
  },
} as const;

const cardImage = {
  rest: { scale: 1 },
  hover: { scale: 1.07 },
};

const cardShade = {
  rest: { opacity: 1 },
  hover: { opacity: 1 },
};

const cardCopy = {
  rest: { y: 0 },
  hover: { y: -4 },
};

function HeadingTitle({ text, className = "" }: { text: string; className?: string }) {
  return (
    <h2 className={`text-center text-xl md:text-5xl font-regular leading-normal md:leading-[58px] tracking-tight text-black uppercase ${className}`}>
      {text}
    </h2>
  );
}

function Subtitle({ text, className = "" }: { text: string; className?: string }) {
  return (
    <p className={`text-center mt-4 text-sm md:text-base leading-6 text-black/90 ${className}`}>
      {text}
    </p>
  );
}

function IconChevronLeft({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
    </svg>
  );
}

function IconChevronRight({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
    </svg>
  );
}

function ExpectCardTile({
  card,
  index,
  isActive,
  onClick
}: {
  card: ExpectCard;
  index: number;
  isActive: boolean;
  onClick: (index: number) => void;
}) {
  return (
    <motion.article
      initial="rest"
      whileHover="hover"
      animate="rest"
      variants={cardContainer}
      transition={{ type: "spring", stiffness: 380, damping: 28 }}
      whileTap={{ scale: 0.99 }}
      onClick={() => onClick(index)}
      className={`relative min-h-[320px] cursor-pointer overflow-hidden rounded-[15px] bg-black/5 shadow-[0_12px_40px_rgba(0,0,0,0.08)] transition-all duration-300 ${isActive ? "ring-2 ring-black/10 scale-[1.01]" : "opacity-100"
        }`}
      style={{ willChange: "transform" }}
    >
      <motion.div
        className="absolute inset-0"
        variants={cardImage}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        style={{ willChange: "transform" }}
      >
        <Image
          src={card.image}
          alt={card.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-contain"
          unoptimized={true}
        />
      </motion.div>

      {/* <motion.div
        variants={cardShade}
        transition={{ duration: 0.35 }}
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"
        aria-hidden
      />

      <motion.div
        variants={cardCopy}
        transition={{ type: "spring", stiffness: 420, damping: 28 }}
        className="absolute inset-x-0 bottom-0 z-[1] p-5 md:p-6 text-center"
      >
        <h3 className="text-base font-semibold tracking-tight text-white md:text-xl uppercase">
          {card.title}
        </h3>
        <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-white/85 md:text-sm">
          {card.description}
        </p>
      </motion.div> */}
    </motion.article>
  );
}

export default function ExpectWhat() {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(2);
  const [isBeginning, setIsBeginning] = useState(false);
  const [isEnd, setIsEnd] = useState(false);

  // Duplicate cards array to solve Swiper's loop limitation for small lists
  const slides = [...cards, ...cards, ...cards];

  const handleSwiper = (swiper: SwiperType) => {
    setSwiperInstance(swiper);
    setActiveIndex(swiper.realIndex % cards.length);
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  const handleSlideChange = (swiper: SwiperType) => {
    setActiveIndex(swiper.realIndex % cards.length);
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  const handleCardClick = (index: number) => {
    swiperInstance?.slideTo(index);
  };

  return (
    <section className="relative py-12 pt-24 lg:py-24 overflow-hidden text-black w-full">
      <div className="max-w-7xl xl:max-w-[1440px] mx-auto px-4 md:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-6">
          <HeadingTitle
            text="WHAT TO EXPECT AT PSS 2027"
            className="mb-2"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-2 max-w-6xl mx-auto"
          >
            <Subtitle
              text="Experience transformative conversations, groundbreaking ideas, and global networking."
            />
          </motion.div>
        </div>

        {/* Navigation Controls */}
        <div className="flex flex-row items-center justify-between md:justify-end gap-6 mb-6 md:mb-12">
          <div className="flex-1 md:hidden">
            {/* Spacer for mobile alignment */}
          </div>
          <div className="flex gap-1.5 md:gap-3">
            <button
              className={`h-9 md:h-10 w-9 md:w-10 rounded-full border border-black/10 flex items-center justify-center transition-all duration-300 ${isBeginning
                  ? "bg-black/5 backdrop-blur-md cursor-not-allowed text-black/30"
                  : "bg-black text-white hover:bg-black/90 active:scale-95 shadow-sm"
                }`}
              onClick={() => swiperInstance?.slidePrev()}
              disabled={isBeginning}
            >
              <IconChevronLeft className="h-5 w-5" />
            </button>
            <button
              className={`h-9 md:h-10 w-9 md:w-10 rounded-full border border-black/10 flex items-center justify-center transition-all duration-300 ${isEnd
                  ? "bg-black/5 backdrop-blur-md cursor-not-allowed text-black/30"
                  : "bg-black text-white hover:bg-black/90 active:scale-95 shadow-sm"
                }`}
              onClick={() => swiperInstance?.slideNext()}
              disabled={isEnd}
            >
              <IconChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Carousel Container (Full Width Edge-to-Edge) */}
      <div className="relative mt-[40px] w-full overflow-visible">
        <Swiper
          effect={"coverflow"}
          grabCursor={false}
          centeredSlides={true}
          slidesPerView={"auto"}
          loop={true}
          coverflowEffect={{
            rotate: 15,
            stretch: -30,
            depth: 180,
            modifier: 1,
            slideShadows: false,
          }}
          onSwiper={handleSwiper}
          onSlideChange={handleSlideChange}
          modules={[EffectCoverflow, Navigation]}
          className="w-full expect-what-swiper !overflow-visible"
          style={{ overflow: "visible" }}
          initialSlide={8}
        >
          {slides.map((card, index) => (
            <SwiperSlide key={index} className="max-w-[80vw] sm:max-w-[55vw] md:max-w-[45vw] lg:max-w-[18vw]">
              <ExpectCardTile
                card={card}
                index={index}
                isActive={index % cards.length === activeIndex}
                onClick={handleCardClick}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Stats Section with limited width */}
      {/* <div className="max-w-7xl xl:max-w-[1440px] mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-4xl justify-center mx-auto mt-14 grid grid-cols-2 gap-8 md:mt-20 md:grid-cols-4 md:gap-6">
          {stats.map((s) => (
            <motion.div
              key={s.label}
              className="text-center"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{
                y: -4,
                transition: { type: "spring", stiffness: 400, damping: 22 },
              }}
            >
              <motion.p
                className="text-3xl font-light tracking-tight text-black md:text-4xl"
                whileHover={{
                  color: "var(--blue-primary)",
                  transition: { duration: 0.2 },
                }}
              >
                {s.value}
              </motion.p>
              <p className="mt-2 text-[10px] font-medium tracking-[0.22em] text-black/45">
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div> */}

      <style dangerouslySetInnerHTML={{
        __html: `
        .expect-what-swiper.swiper {
          overflow: visible !important;
        }
        .expect-what-swiper .swiper-wrapper {
          overflow: visible !important;
        }
        .expect-what-swiper .swiper-slide {
          transition: all 0.9s cubic-bezier(0.25, 1, 0.5, 1);
          opacity: 1;
          pointer-events: auto;
          z-index: 1;
        }
        .expect-what-swiper .swiper-slide-active,
        .expect-what-swiper .swiper-slide:hover {
          opacity: 1;
          z-index: 10 !important;
        }
        .expect-what-swiper .swiper-slide-prev,
        .expect-what-swiper .swiper-slide-next {
          opacity: 1;
          z-index: 5;
        }
      `}} />
    </section>
  );
}
