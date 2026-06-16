"use client";

import React from "react";

const HeroSection = () => {
  return (
    <section
      className="relative w-full h-[60vh] md:min-h-screen flex items-center justify-center overflow-hidden bg-black-primary"
      style={{ clipPath: "inset(0 0 0 0)" }}
    >
      {/* Background Video Wrapper - Locked in place on desktop, scrollable on mobile */}
      <div className="absolute md:fixed inset-0 w-full h-full -z-10 pointer-events-none overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover select-none"
        >
          <source src="/videos/where-india-speaking-industry-converges.webm" type="video/webm" />
          Your browser does not support the video tag.
        </video>
      </div>
    </section>
  );
};

export default HeroSection;
