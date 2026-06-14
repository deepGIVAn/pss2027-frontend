"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import HomeLayout from "../components/home/HomeLayout";
import HeroSection from "../components/home/HeroSection";
import WisdomSection from "../components/home/WisdomSection";

const ExpectWhat = dynamic(() => import("../components/home/ExpectWhat"));
const TwoDaysTransformation = dynamic(
  () => import("../components/home/TwoDaysTransformation")
);
const Message = dynamic(() => import("../components/home/Message"));
const Testimonial = dynamic(() => import("../components/home/Testimonial"));
const WhattoExpect = dynamic(() => import("../components/home/WhattoExpect"));
const CorporateIndustry = dynamic(
  () => import("../components/home/CorporateIndustry")
);
const Sponsors = dynamic(() => import("../components/home/Sponsors"));
const JourneySoFar = dynamic(() => import("../components/home/JourneySoFar"));
const Tickets = dynamic(() => import("../components/home/Tickets"));
const GetInTouch = dynamic(() => import("../components/home/GetInTouch"));

const PRELOAD_IMAGES = [
  "/images/journey2.avif",
  "/images/journey1.avif",
  "/images/carousel/1.webp",
];

const PRELOAD_SECTIONS = [
  () => import("../components/home/ExpectWhat"),
  () => import("../components/home/WhattoExpect"),
  () => import("../components/home/Testimonial"),
  () => import("../components/home/JourneySoFar"),
  () => import("../components/home/CorporateIndustry"),
];

export default function HomePage() {
  useEffect(() => {
    const warmCache = () => {
      PRELOAD_IMAGES.forEach((src) => {
        const img = new window.Image();
        img.src = src;
      });
      PRELOAD_SECTIONS.forEach((loadSection) => {
        void loadSection();
      });
    };

    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(warmCache, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }

    const timer = setTimeout(warmCache, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <HomeLayout>
      <HeroSection />
      <WisdomSection />
      <ExpectWhat />
      <TwoDaysTransformation />
      <Message />
      <Testimonial />
      <WhattoExpect />
      <CorporateIndustry />
      <Sponsors />
      <JourneySoFar />
      <Tickets />
      <GetInTouch />
    </HomeLayout>
  );
}
