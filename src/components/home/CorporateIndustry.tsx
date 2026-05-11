"use client";

import Image from "next/image";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";

import Button from "../common/Button";

type Speaker = {
  name: string;
  role: string;
  company: string;
  image: string;
  flag: string;
  country: string;
};

const speakers: Speaker[] = [
  {
    name: "Aswin Raganathan",
    role: "Design Manager",
    company: "Delivery Hero",
    image: "/images/speakers/1.png",
    flag: "/images/flags/flag-of-bhutan.png",
    country: "Bhutan",
  },
  {
    name: "Dominik Kenzler",
    role: "VP of Design",
    company: "sevdesk",
    image: "/images/speakers/2.png",
    flag: "/images/flags/german-flag.avif",
    country: "Germany",
  },
  {
    name: "Hiba Ganta",
    role: "Product Director",
    company: "Rare Folks",
    image: "/images/speakers/3.png",
    flag: "/images/flags/flag-of-india.webp",
    country: "India",
  },
  {
    name: "Ingrid Dorai-Rokas",
    role: "Staff Product Designer",
    company: "Deepgram",
    image: "/images/speakers/4.png",
    flag: "/images/flags/america.jpg",
    country: "United States",
  },
  {
    name: "Itamar Medeiros",
    role: "VP of Strategy",
    company: "SAP",
    image: "/images/speakers/5.png",
    flag: "/images/flags/flag-of-belgium.jpg",
    country: "Belgium",
  },
  {
    name: "Lade Tawak",
    role: "Researcher & Strategist",
    company: "Limen Labs",
    image: "/images/speakers/6.png",
    flag: "/images/flags/flag-of-south-africa.png",
    country: "South Africa",
  },
  {
    name: "Marcus Chen",
    role: "Head of Product",
    company: "Notion",
    image: "/images/speakers/7.png",
    flag: "/images/flags/flag-of-singapore.png",
    country: "Singapore",
  },
  {
    name: "Priya Sharma",
    role: "Design Director",
    company: "Figma",
    image: "/images/speakers/8.png",
    flag: "/images/flags/flag-of-india.webp",
    country: "India",
  },
  {
    name: "Rohan Mehta",
    role: "Principal Designer",
    company: "Spotify",
    image: "/images/speakers/9.png",
    flag: "/images/flags/flag-of-sweden-as-paths.png",
    country: "Sweden",
  },
  {
    name: "Sara Lindgren",
    role: "VP of Research",
    company: "Klarna",
    image: "/images/speakers/10.png",
    flag: "/images/flags/flag-of-the-united-kingdom.png",
    country: "United Kingdom",
  },
];

function ArrowIcon({
  direction,
  className,
}: {
  direction: "left" | "right";
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d={direction === "left" ? "M15 6L9 12L15 18" : "M9 6L15 12L9 18"}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SpeakerCard({ speaker }: { speaker: Speaker }) {
  return (
    <div className="group flex w-full flex-col">
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[15px] bg-[#F0F0F0] shadow-[0_20px_45px_rgba(0,0,0,0.35)]">
        <Image
          src={speaker.image}
          alt={speaker.name}
          fill
          sizes="(max-width: 768px) 60vw, 200px"
          className="object-cover transition-transform duration-500 scale-[1.01] group-hover:scale-[1.03]"
        />
      </div>

      <div className="mt-4 px-1 relative z-[5]">
        <p className="text-sm font-medium tracking-tight text-white">
          {speaker.name}
        </p>
        <p className="mt-0.5 text-[11px] text-white/55">{speaker.role}</p>
        <div className="shadow-[0_4px_10px_rgba(0,0,0,0.35)] h-14 flex items-start justify-start mt-2">
          <Image
            src={speaker.flag}
            alt={speaker.country}
            title={speaker.country}
            width={100}
            height={100}
            className="object-contain h-full w-auto me-auto rounded-[6px]"
          />
        </div>
      </div>
    </div>
  );
}

export default function CorporateIndustry() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section
      id="speakers"
      className="relative w-full overflow-hidden bg-black-primary text-white"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 pt-20 md:pt-28">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="max-w-xl">
            <h2 className="text-xl md:text-2xl font-medium leading-snug tracking-tight">
              CURATED FOR WHAT MATTERS NOW IN THE
              <br />
              CORPORATE INDUSTRY
            </h2>

            <p className="mt-6 text-sm leading-6 text-white/70">
              Every voice on stage is selected for the topic they can
              <br className="hidden md:block" />
              uniquely deliver not their follower count. International experts
              matched to the challenges European design teams face today.
            </p>
          </div>
        </div>
      </div>

      <div className="relative mt-14 md:mt-20">
        <Image
          src="/svgs/industry_brands_bg.svg"
          alt=""
          aria-hidden
          width={1640}
          height={1000}
          priority={false}
          unoptimized={true}
          className="pointer-events-none !w-full absolute -top-28 left-0 object-cover"
        />

        <div className="relative mx-auto w-full">
          <button
            type="button"
            aria-label="Previous speaker"
            onClick={() => swiperRef.current?.slidePrev()}
            className="absolute left-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition hover:bg-white/30 md:flex"
          >
            <ArrowIcon direction="left" className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next speaker"
            onClick={() => swiperRef.current?.slideNext()}
            className="absolute right-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition hover:bg-white/30 md:flex"
          >
            <ArrowIcon direction="right" className="h-5 w-5" />
          </button>

          <div className="relative z-10 px-6 max-w-[1440px] mx-auto">
            <Swiper
              onSwiper={(s) => {
                swiperRef.current = s;
              }}
              spaceBetween={20}
              slidesPerView={2}
              breakpoints={{
                640: { slidesPerView: 3, spaceBetween: 22 },
                768: { slidesPerView: 4, spaceBetween: 24 },
                1024: { slidesPerView: 5, spaceBetween: 26 },
                1280: { slidesPerView: 6, spaceBetween: 28 },
              }}
              className="!overflow-visible !py-2"
            >
              {speakers.map((speaker) => (
                <SwiperSlide key={speaker.name}>
                  <SpeakerCard speaker={speaker} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-6 pb-20 pt-12 md:pb-28">
        <div className="flex justify-center">
          <Button
            variant="primary"
            size="md"
            className="px-6 text-xs font-normal"
            onClick={() => {
              const el = document.querySelector("#speakers-all");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
          >
            See all Speakers
          </Button>
        </div>
      </div>
    </section>
  );
}
