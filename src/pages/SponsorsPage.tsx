import WebLayout from "../components/common/WebLayout";
import SponsorsHeroSection from "../components/sponsors/SponsorsHeroSection";
import SponsorsList from "../components/sponsors/SponsorsList";

export default function SponsorsPage() {
  return (
    <WebLayout>
      <SponsorsHeroSection />
      <SponsorsList />
    </WebLayout>
  );
}
