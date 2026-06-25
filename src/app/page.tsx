import HeroSection from "../components/home/HeroSection";
import HomeLayout from "../components/home/HomeLayout";
import HomePage from "../pages/HomePage";

import "swiper/css";
import "swiper/css/effect-coverflow";

export default function Home() {
  return (
    <HomeLayout>
      <HeroSection />
      <HomePage />
    </HomeLayout>
  );
}
