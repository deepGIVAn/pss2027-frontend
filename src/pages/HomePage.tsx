"use client";

import dynamic from "next/dynamic";
import HomeLayout from "../components/home/HomeLayout";
import HeroSection from "../components/home/HeroSection";

const WisdomSection = dynamic(() => import("../components/home/WisdomSection"));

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

export default function HomePage() {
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
