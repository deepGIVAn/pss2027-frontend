"use client";

import { useRef, useEffect, useState } from "react";
import ImageWithLoader from "../common/ImageWithLoader";
import { Anton } from "next/font/google";
import { motion } from "framer-motion";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const IOS_MOBILE_IMAGE_MAP: Record<string, string> = {
  "/images/pss2027.avif": "/images/pss2027.avif",
  "/images/card2.avif": "/images/glance/card2-mobile.avif",
  "/images/rightcorner.webp": "/images/glance/rightcorner-mobile.avif",
  "/images/carousel/11.avif": "/images/glance/11-mobile.avif",
  "/images/carousel/14.avif": "/images/glance/14-mobile.avif",
  "/images/carousel/13.avif": "/images/glance/13-mobile.avif",
  "/images/card1.avif": "/images/glance/card1-mobile.avif",
  "/images/card3.avif": "/images/glance/card3-mobile.avif",
  "/images/card6.webp": "/images/glance/card6-mobile.avif",
  "/images/carousel/2.webp": "/images/glance/2-mobile.avif",
  "/images/carousel/15.avif": "/images/glance/15-mobile.avif",
};

function ImageCard({ src, alt, className = "", unoptimized = false }: { src: string; alt: string; className?: string, unoptimized?: boolean }) {
  return (
    <motion.div
      whileHover="hover"
      className={`relative w-full h-full overflow-hidden cursor-pointer rounded-none ${className}`}
    >
      <motion.div
        variants={{
          hover: { scale: 1.05 }
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative w-full h-full"
      >
        <ImageWithLoader
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 45vw, 35vw"
          quality={90}
          className="object-cover"
          unoptimized={unoptimized}
        />
      </motion.div>
    </motion.div>
  );
}

function VideoCard({ src, className = "" }: { src: string; className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad] = useState(true);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const isVimeo = src.includes("vimeo.com");

  useEffect(() => {
    if (isVimeo) return;
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0, rootMargin: "200px" }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
    };
  }, [isVimeo]);

  return (
    <motion.div
      whileHover="hover"
      className={`relative w-full h-full overflow-hidden cursor-pointer shadow-sm rounded-none ${className}`}
    >
      <motion.div
        variants={{
          hover: { scale: 1.03 }
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative w-full h-full"
      >
        {isVimeo ? (
          shouldLoad ? (
            <>
              <iframe
                src={src}
                onLoad={() => setIframeLoaded(true)}
                className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full w-auto h-auto aspect-video pointer-events-none transition-opacity duration-500 ${
                  iframeLoaded ? "opacity-100" : "opacity-0"
                }`}
                style={{ border: 0 }}
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                title="where-india-speaking-industry-converges"
              />
              {!iframeLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-neutral-900 z-10">
                  <div className="w-8 h-8 border-[3px] border-white/20 border-t-white rounded-full animate-spin" />
                </div>
              )}
            </>
          ) : (
            <div className="absolute inset-0 bg-neutral-900" aria-hidden />
          )
        ) : (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            muted
            loop
            playsInline
            preload="none"
          >
            {shouldLoad && <source src={src} type="video/mp4" />}
          </video>
        )}
      </motion.div>
    </motion.div>
  );
}

function StatCard({
  bgClass,
  textColor,
  title,
  subtitle,
  prefix,
  className = ""
}: {
  bgClass: string;
  textColor: string;
  title: string;
  subtitle: string;
  prefix?: string;
  className?: string;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -1, boxShadow: "0 8px 20px rgba(0,0,0,0.06)" }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={`w-full h-full flex flex-col items-center justify-center p-3 text-center cursor-pointer shadow-sm rounded-none ${bgClass} ${className}`}
    >
      {prefix && (
        <span className="text-[9px] md:text-xl font-semibold tracking-widest mb-0.5" style={{ color: textColor }}>
          {prefix}
        </span>
      )}
      <span
        className={`${anton.className} text-2xl md:text-4xl lg:text-6xl`}
        style={{ color: textColor }}
      >
        {title}
      </span>
      <span className="mt-0.5 text-[10px] md:text-xs lg:text-xl font-semibold tracking-wide max-w-[260px] opacity-90 leading-tight" style={{ color: textColor }}>
        {subtitle}
      </span>
    </motion.div>
  );
}

export default function WhattoExpect() {
  const [isIOSMobile, setIsIOSMobile] = useState(false);

  useEffect(() => {
    const checkIOSMobile = () => {
      const userAgent = typeof navigator !== "undefined" ? navigator.userAgent : "";
      const maxTouchPoints = typeof navigator !== "undefined" ? navigator.maxTouchPoints : 0;
      const isIOSDevice =
        /iPad|iPhone|iPod/.test(userAgent) ||
        (userAgent.includes("Mac") && maxTouchPoints > 1);
      const isMobileSize = window.innerWidth < 768;
      setIsIOSMobile(isIOSDevice && isMobileSize);
    };

    checkIOSMobile();
    window.addEventListener("resize", checkIOSMobile);
    return () => window.removeEventListener("resize", checkIOSMobile);
  }, []);

  const getUrl = (src: string): string => {
    if (!isIOSMobile) return src;
    return IOS_MOBILE_IMAGE_MAP[src] || src;
  };

  return (
    <section id="expectations" className="w-full bg-white text-black py-12 md:py-24">
      <div className="w-full">

          <div className="flex flex-col items-center text-center mb-12 md:mb-16">
          {/* <span className="subtitle-1 mb-3">TESTIMONIALS</span> */}
         <h2 className="heading-1 text-black uppercase">
            PSS 2027 at a Glance
          </h2>
        </div> 

        {/* Exact 7-Column, 4-Row Grid Parent with absolute position mapping */}
        <div className="grid grid-cols-2 md:grid-cols-7 md:grid-rows-4 gap-2 md:gap-4 w-full md:aspect-[7/4] bg-white rounded-none">

          {/* Card 1: Video on Desktop, Image on Mobile */}
          <div className="col-span-2 md:col-start-1 md:col-end-4 md:row-start-1 md:row-end-3 h-[210px] md:h-auto">
            <div className="hidden md:block h-full w-full">
              <VideoCard src="https://player.vimeo.com/video/1201117459?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1&muted=1&loop=1&background=1" />
            </div>
            <div className="block md:hidden h-full w-full">
              <ImageCard src={getUrl("/images/pss2027.avif")} alt="PSS 2027" />
            </div>
          </div>

          {/* Card 2: Stat "100+ Talks" (col-start-4 col-end-5 row-start-1 row-end-2) */}
          <div className="col-span-1 md:col-start-4 md:col-end-5 md:row-start-1 md:row-end-2 h-[180px] md:h-auto">
            <StatCard
              bgClass="bg-gradient-to-r from-[#EAF5DA] to-[#A2C584]"
              textColor="#0F131A"
              title="9th"
              subtitle="Edition"
            />
          </div>

          {/* Card 3: Image (col-start-5 col-end-7 row-start-1 row-end-2) */}
          <div className="col-span-1 md:col-start-5 md:col-end-7 md:row-start-1 md:row-end-2 h-[180px] md:h-auto">
            <ImageCard src={getUrl("/images/card2.avif")} alt="Summit social bonfire gathering"  />
          </div>

          {/* Card 4: Image (col-start-7 col-end-8 row-start-1 row-end-2) */}
          <div className="col-span-1 md:col-start-7 md:col-end-8 md:row-start-1 md:row-end-2 aspect-square md:aspect-auto md:h-auto">
            <ImageCard src={getUrl("/images/rightcorner.webp")} alt="Hands-on interactive masterclass session" />
          </div>

          {/* Card 5: Image (col-start-4 col-end-6 row-start-2 row-end-3) */}
          <div className="col-span-1 md:col-start-4 md:col-end-6 md:row-start-2 md:row-end-3 aspect-square md:aspect-auto md:h-auto">
            <ImageCard src={getUrl("/images/carousel/11.avif")} alt="Summit amphitheater stage"  />
          </div>

          {/* Card 6: Video (col-start-6 col-end-8 row-start-2 row-end-4) */}
          <div className="col-span-2 md:col-start-6 md:col-end-8 md:row-start-2 md:row-end-4 h-[320px] md:h-auto">
            <ImageCard src={getUrl("/images/carousel/14.avif")} alt="Keynote session panel speakers"  />
          </div>

          {/* Card 7: Image (col-start-1 col-end-2 row-start-3 row-end-4) */}
          <div className="col-span-1 md:col-start-1 md:col-end-2 md:row-start-3 md:row-end-4 h-[180px] md:h-auto">
            <ImageCard src={getUrl("/images/carousel/13.avif")} alt="Summit dynamic stage lights" />
          </div>

          {/* Card 8: Stat "1,800+ Attendees" (col-start-2 col-end-4 row-start-3 row-end-4) */}
          <div className="col-span-1 md:col-start-2 md:col-end-4 md:row-start-3 md:row-end-4 h-[180px] md:h-auto">
            <StatCard
              bgClass="bg-gradient-to-r from-[#FDF6CE] to-[#F9E179]"
              textColor="#2C2F3D"
              title="125+"
              subtitle="Subject Matter Experts (professional speakers)"
            />
          </div>

          {/* Card 9: Image (col-start-4 col-end-5 row-start-3 row-end-4) */}
          <div className="col-span-1 md:col-start-4 md:col-end-5 md:row-start-3 md:row-end-4 aspect-square md:aspect-auto md:h-auto">
            <ImageCard src={getUrl("/images/card1.avif")} alt="Speaker on stage" />
          </div>

          {/* Card 10: Stat "150+ Speakers" (col-start-5 col-end-6 row-start-3 row-end-4) */}
          <div className="col-span-1 md:col-start-5 md:col-end-6 md:row-start-3 md:row-end-4 aspect-square md:aspect-auto md:h-auto">
            <StatCard
              bgClass="bg-gradient-to-r from-[#CBFAFC] to-[#99E8EB]"
              textColor="#2B2D3D"
              title="15+"
              subtitle="Countries"
            />
          </div>

          {/* Card 11: Image (col-start-1 col-end-3 row-start-4 row-end-5) */}
          <div className="col-span-2 md:col-start-1 md:col-end-3 md:row-start-4 md:row-end-5 h-[210px] md:h-auto">
            <ImageCard src={getUrl("/images/card3.avif")} alt="Keynote session panel speakers" />
          </div>

          {/* Card 12: Stat "80+ Countries" (col-start-3 col-end-4 row-start-4 row-end-5) */}
          <div className="col-span-1 md:col-start-3 md:col-end-4 md:row-start-4 md:row-end-5 h-[180px] md:h-auto">
            <StatCard
              bgClass="bg-gradient-to-r from-[#FDC78C] to-[#F39B6B]"
              textColor="#292E37"
              prefix=""
              title="200+"
              subtitle="Delegates"
            />
          </div>

          {/* Card 13: Image (col-start-4 col-end-6 row-start-4 row-end-5) */}
          <div className="col-span-1 md:col-start-4 md:col-end-6 md:row-start-4 md:row-end-5 h-[180px] md:h-auto">
            <ImageCard src={getUrl("/images/card6.webp")} alt="Crowd attending panel discussions" />
          </div>

          {/* Card 14: Image (col-start-6 col-end-7 row-start-4 row-end-5) */}
          <div className="col-span-1 md:col-start-6 md:col-end-7 md:row-start-4 md:row-end-5 h-[180px] md:h-auto">
            <ImageCard src={getUrl("/images/carousel/2.webp")} alt="Sandeep speaking on stage" />
          </div>

          {/* Card 15: Image (col-start-7 col-end-8 row-start-4 row-end-5) */}
          <div className="col-span-1 md:col-start-7 md:col-end-8 md:row-start-4 md:row-end-5 h-[180px] md:h-auto">
            <ImageCard src={getUrl("/images/carousel/15.avif")} alt="Summit attendees celebration" />
          </div>

        </div>
      </div>
    </section>
  );
}
