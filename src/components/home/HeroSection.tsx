import { carouselTextureUrl, CAROUSEL_IMAGES } from "@/src/lib/carouselImageUrl";
import HeroCarouselGate from "./HeroCarouselGate";
import HeroCta from "./HeroCta";

const HeroSection = () => {
  // Preload first 2 images for mobile (w=640) and first 4 images for desktop (w=828)
  const mobilePreloads = CAROUSEL_IMAGES.slice(0, 2).map((img) => carouselTextureUrl(img, true));
  const desktopPreloads = CAROUSEL_IMAGES.slice(0, 4).map((img) => carouselTextureUrl(img, false));

  return (
    <section
      id="hero"
      className="relative z-[5] flex min-h-0 w-full flex-col items-center bg-white mt-10 md:mt-none pt-32"
    >
      {/* Responsive preloads auto-hoisted to the head by React 19 */}
      {mobilePreloads.map((url, idx) => (
        <link
          key={`mobile-preload-${idx}`}
          rel="preload"
          as="image"
          href={url}
          media="(max-width: 767px)"
          fetchPriority="high"
        />
      ))}
      {desktopPreloads.map((url, idx) => (
        <link
          key={`desktop-preload-${idx}`}
          rel="preload"
          as="image"
          href={url}
          media="(min-width: 768px)"
          fetchPriority="high"
        />
      ))}

      <div className="relative z-20 max-w-5xl w-full flex flex-col items-center text-center px-4 bg-white">
        <h1 className="text-[34px] md:text-[64px] leading-[1.05] font-semibold text-black mb-6 tracking-[-0.03em] uppercase animate-hero-rise animation-delay-200">
          PROFESSIONAL SPEAKERS <br />
          SUMMIT 2027
        </h1>

        <p className="text-black text-lg md:text-[18px] max-w-4xl mb-6 font-semibold animate-hero-rise animation-delay-100">
          9th & 10th January 2027
        </p>

        <p className="text-black text-lg md:text-[21px] max-w-4xl mb-10 font-normal animate-hero-rise animation-delay-300">
          Where Speakers Get Seen and Corporates Find Voices That Deliver
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-5 mb-6 animate-hero-rise animation-delay-400">
          <HeroCta />
        </div>
      </div>

      <div className="relative z-[6] mt-8 md:mt-[-100px] mb-[-15px] md:mb-0 w-full 2xl:mt-[-65px]">
        <HeroCarouselGate />
      </div>
    </section>
  );
};

export default HeroSection;
