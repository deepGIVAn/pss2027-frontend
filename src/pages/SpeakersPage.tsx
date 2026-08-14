import WebLayout from "../components/common/WebLayout";
import SpeakerHeroSection from "../components/speakers/SpeakerHeroSection";
import SpeakersList from "../components/speakers/SpeakersList";

export default function SpeakersPage() {
  return (
    <WebLayout>
      <SpeakerHeroSection />
      <SpeakersList />
    </WebLayout>
  );
}
