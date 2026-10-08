import WebLayout from "../components/common/WebLayout";
import AwardHeroSection from "../components/speaker-award/AwardHeroSection";
import Impactful from "../components/speaker-award/Impactful";
import WhySignup from "../components/speaker-award/WhySignup";
import WhyCorporate from "../components/speaker-award/WhyCorporate";
import StandToWin from "../components/speaker-award/StandToWin";
import Journey from "../components/speaker-award/Journey";
import Evaluation from "../components/speaker-award/Evaluation";
import HowToApply from "../components/speaker-award/HowToApply";
import MissOut from "../components/speaker-award/MissOut";

export default function ImpactfulSpeakerAwardPage() {
  return (
    <WebLayout>
      <AwardHeroSection />
      <Impactful />
      <WhySignup />
      <WhyCorporate />
      <StandToWin />
      <Journey />
      <Evaluation />
      <HowToApply />
      <MissOut />
    </WebLayout>
  );
}
