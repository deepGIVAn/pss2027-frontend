import CorporateIndustry from "../components/home/CorporateIndustry";
import NewSpeaker from "../components/home/NewSpeaker";
import ExpectWhat from "../components/home/ExpectWhat";
import ForCorporates from "../components/home/ForCorporates";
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
      <ForCorporates />
      <TwoDaysTransformation />
      <Message />
      <Testimonial />
      <WhattoExpect />
      <div className="bg-black-primary">
        <NewSpeaker />
        <CorporateIndustry />
      </div>
      <Sponsors />
      <JourneySoFar />
      <Tickets />
      <GetInTouch />
    </>
  )
}
