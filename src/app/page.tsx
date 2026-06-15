import HomeLayout from "../components/home/HomeLayout";
import HeroSection from "../components/home/HeroSection";
import HomePage from "../pages/HomePage";

export default function Home() {
  return (
    <HomeLayout>
      <HeroSection />
      <HomePage />
    </HomeLayout>
  );
}
