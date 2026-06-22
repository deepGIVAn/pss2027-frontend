"use client";

import WisdomSection from "../components/home/WisdomSection";
import ExpectWhat from "../components/home/ExpectWhat";
import TwoDaysTransformation from "../components/home/TwoDaysTransformation";
import Message from "../components/home/Message";
import Testimonial from "../components/home/Testimonial";
import WhattoExpect from "../components/home/WhattoExpect";
import CorporateIndustry from "../components/home/CorporateIndustry";
import Sponsors from "../components/home/Sponsors";
import JourneySoFar from "../components/home/JourneySoFar";
import Tickets from "../components/home/Tickets";
import GetInTouch from "../components/home/GetInTouch";

export default function HomePage() {
  return (
    <>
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
    </>
  );
}
