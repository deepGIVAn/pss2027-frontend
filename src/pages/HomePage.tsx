import CorporateIndustry from "../components/home/CorporateIndustry";
import ExpectWhat from "../components/home/ExpectWhat";
import GetInTouch from "../components/home/GetInTouch";
import JourneySoFar from "../components/home/JourneySoFar";
import Message from "../components/home/Message";
import Sponsors from "../components/home/Sponsors";
import Testimonial from "../components/home/Testimonial";
import Tickets from "../components/home/Tickets";
import TwoDaysTransformation from "../components/home/TwoDaysTransformation";
import WhattoExpect from "../components/home/WhattoExpect";
import WisdomSection from "../components/home/WisdomSection";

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
  )
}
