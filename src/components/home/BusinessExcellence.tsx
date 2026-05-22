"use client"

import React, { useEffect, useRef, useState, memo, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectCoverflow } from "swiper/modules";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import type { Swiper as SwiperType } from "swiper";

const pillars = [
  {
    title: "BRAND TRANSFORMATION",
    description: "Create a distinct voice, sharpen differentiation, and build brands that command trust and relevance.",
    image: "/images/videos/brand_marketing_transformation.jpg",
    video: "/videos/brand_marketing_transformation.mp4",
    link: "/"
  },
  {
    title: "AI & DIGITAL SERIES",
    description: "Transform your brand, leadership, sales, and marketing performance with practical, applied AI strategies.",
    image: "/images/videos/ai_digital_transformation.jpg",
    video: "/videos/ai_digital_transformation.mp4",
    link: "/"
  },
  {
    title: "SALES TRANSFORMATION",
    description: "Equip sales teams to sell with credibility and consistency in complex, high-stakes environments.",
    image: "/images/videos/sales_transformation.jpg",
    video: "/videos/sales_transformation.mp4",
    link: "/"
  },
  {
    title: "CULTURE TRANSFORMATION",
    description: "Develop a culture that attracts top talent and aligns with your brand values.",
    image: "/images/videos/branded_culture_tranformation.jpg",
    video: "/videos/branded_culture_tranformation.mp4",
    link: "/"
  },
  {
    title: "CUSTOMER EXPERIENCE",
    description: "Design and deliver seamless branded customer experiences that build loyalty.",
    image: "/images/videos/customer_experience_transformation.jpg",
    video: "/videos/customer_experience_transformation.mp4",
    link: "/"
  },
  {
    title: "PERSONAL BRANDING",
    description: "Master the art of personal branding to enhance professional influence and credibility.",
    image: "/images/videos/personal_branding_transformation.jpg",
    video: "/videos/personal_branding_transformation.mp4",
    link: "/"
  },
];

interface PillarCardProps {
  pillar: typeof pillars[0];
  isActive: boolean;
  onClick: (index: number) => void;
  index: number;
}

const PillarCard = memo(({ 
  pillar, 
  isActive, 
  onClick,
  index
}: PillarCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
    if (!videoLoaded && !isLoading) {
      setIsLoading(true);
      const video = document.createElement("video");
      video.src = pillar.video;
      video.preload = "auto";
      video.oncanplay = () => {
        setVideoLoaded(true);
        setIsLoading(false);
      };
      video.onerror = () => {
        setIsLoading(false);
      };
    }
  }, [pillar.video, videoLoaded, isLoading]);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
  }, []);

  const handleCardClick = useCallback(() => {
    onClick(index);
  }, [onClick, index]);

  useEffect(() => {
    if (videoRef.current) {
      if ((isHovered || isActive) && videoLoaded) {
        videoRef.current.play().catch((err) => console.log("Video play failed", err));
      } else {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    }
  }, [isHovered, isActive, videoLoaded]);

  return (
    <div
      className="relative aspect-5/7 rounded-[20px] overflow-hidden group transition-all duration-700 border border-white/10 [box-shadow:0_0_20px_rgba(255,255,255,0.05)] group-[.swiper-slide-active]:[box-shadow:0_0_40px_rgba(255,255,255,0.15)] cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleCardClick}
    >
      <Link href={pillar.link}>
        <Image
          src={pillar.image}
          alt={pillar.title}
          fill
          sizes="(max-width: 640px) 70vw, (max-width: 1024px) 40vw, 20vw"
          className={`object-cover transition-opacity duration-500 ${(isHovered || isActive) && videoLoaded ? "opacity-0" : "opacity-100"}`}
        />
        {/* Loading Indicator */}
        {isLoading && isHovered && (
          <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/20">
            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          </div>
        )}
        {(videoLoaded || (isActive && !videoLoaded)) && (
          <video
            ref={videoRef}
            src={pillar.video}
            loop
            muted
            playsInline
            onCanPlay={() => setVideoLoaded(true)}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isHovered || isActive ? "opacity-100" : "opacity-0"}`}
          />
        )}
      </Link>
    </div>
  );
});

PillarCard.displayName = "PillarCard";

export default function BusinessExcellence() {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const [activeIndex, setActiveIndex] = useState(3);

  const handleSlideChange = useCallback((swiper: SwiperType) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
    setActiveIndex(swiper.activeIndex);
  }, []);

  const handleSwiper = useCallback((swiper: SwiperType) => {
    setSwiperInstance(swiper);
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
    setActiveIndex(swiper.activeIndex);
  }, []);

  const handleCardClick = useCallback((index: number) => {
    swiperInstance?.slideTo(index);
  }, [swiperInstance]);

  return (
    <section className="relative py-12 pt-24 lg:py-24 px-4 md:px-8 overflow-hidden">
      <div className="max-w-7xl xl:max-w-[1440px] mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-6">
          <HeadingTitle
            text="YOUR ROADMAP TO BUSINESS EXCELLENCE"
            className="heading-1 mb-2"
          />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-2 max-w-6xl mx-auto"
          >
            <Subtitle
              text="A clear, proven pathway to brand-led growth"
            />
            <p className="subtitle-2">
              Seven strategic pillars. One integrated ecosystem — delivered through a structured pathway of transformation domains and specialist academies.
            </p>
          </motion.div>
        </div>

        {/* Navigation Controls */}
        <div className="flex flex-row items-center justify-between md:justify-end gap-6 mb-6 md:mb-12">
          <div className="flex-1 md:hidden">
            {/* Spacer for mobile alignment */}
          </div>
          <div className="flex gap-1.5 md:gap-3">
            <button
              className={`h-9 md:h-10 w-9 md:w-10 rounded-full border border-white/10 flex items-center justify-center transition-all duration-300 ${
                isBeginning 
                  ? "bg-white/5 backdrop-blur-md cursor-not-allowed text-white" 
                  : "bg-white text-black hover:bg-white/90 active:scale-95"
              }`}
              onClick={() => swiperInstance?.slidePrev()}
              disabled={isBeginning}
            >
              <IconChevronLeft className="h-6 w-6" />
            </button>
            <button
              className={`h-9 md:h-10 w-9 md:w-10 rounded-full border border-white/10 flex items-center justify-center transition-all duration-300 ${
                isEnd 
                  ? "bg-white/5 backdrop-blur-md cursor-not-allowed text-white" 
                  : "bg-white text-black hover:bg-white/90 active:scale-95"
              }`}
              onClick={() => swiperInstance?.slideNext()}
              disabled={isEnd}
            >
              <IconChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative mt-[40px]">
          <Swiper
            effect={"coverflow"}
            grabCursor={false}
            centeredSlides={true}
            slidesPerView={"auto"}
            loop={false}
            coverflowEffect={{
              rotate: 20,
              stretch: -60,
              depth: 250,
              modifier: 1,
              slideShadows: false,
            }}
            onSwiper={handleSwiper}
            onSlideChange={handleSlideChange}
            modules={[EffectCoverflow, Navigation]}
            className="w-full pb-[80px]! business-excellence-swiper overflow-visible!"
            style={{ overflow: "visible" }}
            initialSlide={3}
          >
            {pillars.map((pillar, index) => (
              <SwiperSlide key={index} className="max-w-[70vw] sm:max-w-[50vw] md:max-w-[40vw] lg:max-w-[20vw]">
                <PillarCard 
                  pillar={pillar} 
                  index={index}
                  isActive={index === activeIndex}
                  onClick={handleCardClick}
                />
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
