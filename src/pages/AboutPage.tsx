"use client";

import WebLayout from "../components/common/WebLayout";
import HeroSection from "../components/about/HeroSection";
import AboutPss from "../components/about/AboutPss";
import AboutPsai from "../components/about/AboutPsai";
import AboutGsf from "../components/about/AboutGsf";

export default function AboutPage() {
  return (
    <WebLayout header={true} footer={true}>
      <HeroSection />
      <AboutPss />
      <AboutPsai />
      <AboutGsf />
    </WebLayout>
  );
}


