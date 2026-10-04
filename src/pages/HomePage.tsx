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
      <div className="content-visibility-deferred"><ExpectWhat /></div>
      <div className="content-visibility-deferred"><ForCorporates /></div>
      <div className="content-visibility-deferred"><TwoDaysTransformation /></div>
      <Message />
      <div className="content-visibility-deferred"><Testimonial /></div>
      <div className="content-visibility-deferred"><WhattoExpect /></div>
      <div className="content-visibility-deferred bg-black-primary">
        <NewSpeaker />
        <CorporateIndustry />
      </div>
      <div className="content-visibility-deferred"><Sponsors /></div>
      <div className="content-visibility-deferred"><JourneySoFar /></div>
      <div className="content-visibility-deferred"><Tickets /></div>
      <div className="content-visibility-deferred"><GetInTouch /></div>
    </>
  )
}
