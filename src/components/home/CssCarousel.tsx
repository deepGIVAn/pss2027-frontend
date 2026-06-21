"use client";

import React from "react";
import Image from "next/image";
import { CAROUSEL_IMAGES } from "@/src/lib/carouselImageUrl";

export default function CssCarousel() {
  // Ensure we have exactly 12 items for the 3D cylinder geometry (360 degrees / 12 = 30 degrees per item)
  const cylinderImages = CAROUSEL_IMAGES.slice(0, 12);

  return (
    <div className="relative w-full h-[380px] md:h-[500px] overflow-hidden bg-white flex items-center justify-center select-none">
      <div className="perspective-container relative w-full h-full flex items-center justify-center overflow-visible">
        {/* 3D Rotating Stage Container */}
        <div className="relative w-[360px] h-[320px] md:w-[450px] md:h-[380px] transform-style-3d animate-css-3d-carousel will-change-transform">
          {cylinderImages.map((src, index) => {
            const angle = index * 30; // 12 cards spaced at 30 degrees
            return (
              <div
                key={src}
                className="absolute inset-0 backface-hidden w-full h-full select-none carousel-card"
                style={{
                  transform: `rotateY(${angle}deg) translateZ(calc(-1 * var(--carousel-radius)))`,
                  WebkitTransform: `rotateY(${angle}deg) translateZ(calc(-1 * var(--carousel-radius)))`,
                }}
              >
                <Image
                  src={src}
                  alt={`Speakers Summit Speaker ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 360px, 450px"
                  priority={index < 4}
                  className="object-cover rounded-none border-none pointer-events-none"
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
