"use client";

import Image from "next/image";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";

import Button from "../common/Button";

type Speaker = {
  company: string;
  image: string;
  flag: string;
  country: string;
};

const speakers: Speaker[] = [
  {
    company: "Delivery Hero",
    image: "/images/10.png",
    flag: "/images/flags/german-flag.avif",
    country: "Germany",
  },
  {
    company: "sevdesk",
    image: "/images/9.png",
    flag: "/images/flags/flag-of-india.webp",
    country: "India",
  },
  {
    company: "Rare Folks",
    image: "/images/8.png",
    flag: "/images/flags/flag-of-south-africa.png",
    country: "South Africa",
  },
  {
    company: "Deepgram",
    image: "/images/7.png",
    flag: "/images/flags/flag-of-the-united-kingdom.png",
    country: "United Kingdom",
  },
  {
    company: "SAP",
    image: "/images/6.png",
    flag: "/images/flags/flag-of-india.webp",
    country: "India",
  },
  {
    company: "Limen Labs",
    image: "/images/55.png",
    flag: "/images/flags/flag-of-maldives.png",
    country: "Maldive",
  },
  {
    company: "Notion",
    image: "/images/4.png",
    flag: "/images/flags/flag-of-singapore.png",
    country: "Singapore",
  },
  {
    company: "Figma",
    image: "/images/3.png",
    flag: "/images/flags/flag-of-russia.jpg",
    country: "Russia",
  },
  {
    company: "Spotify",
    image: "/images/22.png",
    flag: "/images/flags/flag-of-india.webp",
    country: "India",
  },
  {
    company: "Klarna",
    image: "/images/11.png",
    flag: "/images/flags/flag-of-bhutan.png",
    country: "Bhutan",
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
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[15px] bg-[#F0F0F0]">
        <Image
          src={speaker.image}
          alt={speaker.company}
          fill
          unoptimized
          sizes="(max-width: 768px) 60vw, 200px"
          className="object-cover transition-transform duration-500 scale-[1.01] group-hover:scale-[1.03]"
        />
      </div>

      <div className="mt-4 px-1 relative z-[5]">
         <p className="text-xs font-medium tracking-tight text-white">
          {speaker.country}
        </p>
        <div className="h-14 flex items-start justify-start mt-2">
          <Image
            src={speaker.flag}
            alt={speaker.country}
            title={speaker.country}
            width={100}
            height={100}
            className="object-contain h-[35px] w-auto me-auto rounded-[6px]"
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
            <h2 className="text-xl md:text-5xl font-regular leading-[58px] tracking-tight">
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
                768: { slidesPerView: 3, spaceBetween: 24 },
                1024: { slidesPerView: 4, spaceBetween: 26 },
                1280: { slidesPerView: 5, spaceBetween: 28 },
              }}
              className="!overflow-visible !py-2"
            >
              {speakers.map((speaker) => (
                <SwiperSlide key={speaker.image}>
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
            className="px-6 text-[13px] font-normal"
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
