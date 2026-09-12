"use client";

import Image from "next/image";

const HERO_DESKTOP = "/images/award_herobg_new_1.avif";
const HERO_MOBILE = "/images/award_herobg_newmob_1.avif";
const HERO_TABLET = "/images/award_hero_tablet_1.avif";

export default function AwardHeroSection() {
  return (
    <section className="relative w-full min-h-[88vh] sm:min-h-[90vh] md:min-h-0 md:aspect-[1024/682] xl:aspect-auto xl:min-h-[70vh] bg-black overflow-hidden">
      {/* Mobile — same position as before: below header/app banner */}
      <div className="absolute inset-0 z-0 md:hidden pt-[7.25rem] sm:pt-[7.75rem]">
        <div className="relative h-full w-full">
          <Image
            src={HERO_MOBILE}
            alt="Impactful Speaker Award 2027"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_top]"
          />
        </div>
      </div>

      {/* Tablet (768–1279) */}
      <div className="absolute inset-0 z-0 hidden md:block xl:hidden">
        <Image
          src={HERO_TABLET}
          alt="Impactful Speaker Award 2027"
          fill
          priority
          sizes="100vw"
          className="object-contain object-center"
        />
      </div>

      {/* Desktop (1280+) */}
      <div className="absolute inset-0 z-0 hidden xl:block">
        <Image
          src={HERO_DESKTOP}
          alt="Impactful Speaker Award 2027 — Celebrating the power of India's most impactful voices."
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Mobile only — gradient covers header gap AND overlaps into image so the hard top edge blends away */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[12.5rem] sm:h-[13rem] md:hidden"
        style={{
          background:
            "linear-gradient(to bottom, #000 0%, #000 48%, rgba(0,0,0,0.72) 62%, rgba(0,0,0,0.28) 78%, transparent 100%)",
        }}
      />

      {/* Desktop top fade */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-20 sm:h-24 md:h-28 bg-gradient-to-b from-black/35 via-black/10 to-transparent hidden xl:block"
      />
    </section>
  );
}
