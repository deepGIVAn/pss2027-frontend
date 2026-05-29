"use client";

import HomeLayout from "../components/home/HomeLayout";
// import AboutSummit from "../components/home/AboutSummit";
import CorporateIndustry from "../components/home/CorporateIndustry";
import ExpectWhat from "../components/home/ExpectWhat";
import GetInTouch from "../components/home/GetInTouch";
import HeroSection from "../components/home/HeroSection";
import JourneySoFar from "../components/home/JourneySoFar";
import Sponsors from "../components/home/Sponsors";
import Testimonial from "../components/home/Testimonial";
import Tickets from "../components/home/Tickets";
import TwoDaysTransformation from "../components/home/TwoDaysTransformation";
import WhattoExpect from "../components/home/WhattoExpect";
import WisdomSection from "../components/home/WisdomSection";
// import YearsJourney from "../components/home/YearsJourney";
import Message from "../components/home/Message";
import HowPsaiAddsValue from "../components/home/HowPsaiAddsValue";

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
      {/* <Message /> */}
      <HowPsaiAddsValue />
      <CorporateIndustry />
      {/* <TwoDaysTransformation /> */}
      {/* <YearsJourney /> */}
      <Sponsors />
      <JourneySoFar />
      {/* <AboutSummit /> */}
      <Tickets />
      <GetInTouch />
    </HomeLayout>
  );
}
