"use client";

import React, { useState, memo, useCallback } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { EffectCoverflow, Navigation } from "swiper/modules";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";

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

function HeadingTitle({ text, className = "" }: { text: string; className?: string }) {
  return (
    <h2
      className={`text-center text-xl md:text-5xl font-regular leading-normal md:leading-[58px] tracking-tight text-black uppercase ${className}`}
    >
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

interface ExpectCardTileProps {
  card: ExpectCard;
  onClick: (index: number) => void;
  index: number;
}

const ExpectCardTile = memo(({ card, onClick, index }: ExpectCardTileProps) => {
  const handleCardClick = useCallback(() => {
    onClick(index);
  }, [onClick, index]);

  return (
    <div
      className="relative aspect-5/7 rounded-[20px] overflow-hidden group transition-all duration-700 border border-black/10 [box-shadow:0_0_20px_rgba(0,0,0,0.05)] group-[.swiper-slide-active]:[box-shadow:0_0_40px_rgba(0,0,0,0.15)] cursor-pointer"
      onClick={handleCardClick}
    >
      <Image
        src={card.image}
        alt={card.title}
        fill
        sizes="(max-width: 640px) 70vw, (max-width: 1024px) 40vw, 20vw"
        className="object-cover transition-opacity duration-500"
        unoptimized
      />
    </div>
  );
});

ExpectCardTile.displayName = "ExpectCardTile";

// Triplicate slides so Swiper loop works reliably with coverflow + few items
const slides = [...cards, ...cards, ...cards];

export default function ExpectWhat() {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

  const handleSwiper = useCallback((swiper: SwiperType) => {
    setSwiperInstance(swiper);
  }, []);

  const handleCardClick = useCallback(
    (index: number) => {
      swiperInstance?.slideTo(index);
    },
    [swiperInstance]
  );

  return (
    <section className="relative py-12 pt-24 lg:py-24 px-4 md:px-8 overflow-hidden text-black w-full">
      <div className="max-w-7xl xl:max-w-[1440px] mx-auto relative z-10">
        <div className="text-center mb-6">
          <HeadingTitle text="WHAT TO EXPECT AT PSS 2027" className="mb-2" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-2 max-w-6xl mx-auto"
          >
            <Subtitle text="Experience transformative conversations, groundbreaking ideas, and global networking." />
          </motion.div>
        </div>

        <div className="flex flex-row items-center justify-between md:justify-end gap-6 mb-6 md:mb-12">
          <div className="flex-1 md:hidden" />
          <div className="flex gap-1.5 md:gap-3">
            <button
              type="button"
              className="h-9 md:h-10 w-9 md:w-10 rounded-full border border-black/10 flex items-center justify-center transition-all duration-300 bg-black text-white hover:bg-black/90 active:scale-95 shadow-sm"
              onClick={() => swiperInstance?.slidePrev()}
            >
              <IconChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              className="h-9 md:h-10 w-9 md:w-10 rounded-full border border-black/10 flex items-center justify-center transition-all duration-300 bg-black text-white hover:bg-black/90 active:scale-95 shadow-sm"
              onClick={() => swiperInstance?.slideNext()}
            >
              <IconChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>

        <div className="relative mt-[40px]">
          <Swiper
            effect={"coverflow"}
            grabCursor={false}
            centeredSlides={true}
            slidesPerView={"auto"}
            loop={true}
            coverflowEffect={{
              rotate: 20,
              stretch: -60,
              depth: 250,
              modifier: 1,
              slideShadows: false,
            }}
            onSwiper={handleSwiper}
            modules={[EffectCoverflow, Navigation]}
            className="w-full pb-[80px]! business-excellence-swiper overflow-visible!"
            style={{ overflow: "visible" }}
            initialSlide={cards.length + 2}
          >
            {slides.map((card, index) => (
              <SwiperSlide
                key={index}
                className="max-w-[70vw] sm:max-w-[50vw] md:max-w-[40vw] lg:max-w-[20vw]"
              >
                <ExpectCardTile card={card} index={index} onClick={handleCardClick} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style jsx global>{`
        .business-excellence-swiper.swiper {
          overflow: visible !important;
        }
        .business-excellence-swiper .swiper-wrapper {
          overflow: visible !important;
        }
        .business-excellence-swiper .swiper-slide {
          transition: all 0.9s cubic-bezier(0.25, 1, 0.5, 1);
          opacity: 1;
          filter: blur(1px);
          pointer-events: auto;
          z-index: 1;
        }
        .business-excellence-swiper .swiper-slide-active,
        .business-excellence-swiper .swiper-slide:hover {
          opacity: 1;
          z-index: 10 !important;
          filter: blur(0);
        }
        .business-excellence-swiper .swiper-slide-prev,
        .business-excellence-swiper .swiper-slide-next {
          opacity: 1;
          filter: blur(0.5px);
          z-index: 5;
        }
      `}</style>
    </section>
  );
}
