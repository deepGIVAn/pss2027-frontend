"use client";

import Image from "next/image";
import ImageWithLoader from "../common/ImageWithLoader";
import Button from "../common/Button";

type Speaker = {
  company: string;
  image: string;
  flag: string;
  country: string;
};

const speakers: Speaker[] = [
  {
    company: "Mike Handcock",
    image: "/images/speakers/1.jpg",
    flag: "/images/flags/flag-of-south-africa.png",
    country: "South Africa",
  },
  {
    company: "Janice B Gordon",
    image: "/images/speakers/2.jpg",
    flag: "/images/flags/flag-of-the-united-kingdom.png",
    country: "United Kingdom",
  },
  {
    company: "Eugene Seah",
    image: "/images/speakers/3.jpg",
    flag: "/images/flags/flag-of-singapore.png",
    country: "Singapore",
  },
  {
    company: "Elena Polunchikova",
    image: "/images/speakers/4.jpg",
    flag: "/images/flags/flag-of-russia.jpg",
    country: "Russia",
  },
  {
    company: "Dorgi Dhradhul",
    image: "/images/speakers/5.jpg",
    flag: "/images/flags/flag-of-bhutan.png",
    country: "Bhutan",
  },
  {
    company: "Stefan Dietz",
    image: "/images/speakers/6.jpg",
    flag: "/images/flags/german-flag.avif",
    country: "Germany",
  },
  {
    company: "Amitabh Kant",
    image: "/images/speakers/7.jpg",
    flag: "/images/flags/flag-of-india.webp",
    country: "India",
  },
  {
    company: "Ashish Vidyarthi",
    image: "/images/speakers/8.webp",
    flag: "/images/flags/flag-of-india.webp",
    country: "India",
  },
  {
    company: "Paul du Toit CSP",
    image: "/images/speakers/9.jpeg",
    flag: "/images/flags/flag-of-south-africa.png",
    country: "South Africa",
  },
  {
    company: "Paritosh Pathak",
    image: "/images/speakers/10.jpg",
    flag: "/images/flags/flag-of-india.webp",
    country: "India",
  },
  {
    company: "Julia Grace",
    image: "/images/speakers/11.webp",
    flag: "/images/flags/flag-of-new-zealand.png",
    country: "New Zealand",
  },
  {
    company: "Laschkolnig Martin",
    image: "/images/speakers/laschkolnig-martin.png",
    flag: "/images/flags/austria.png",
    country: "Austria",
  },
  {
    company: "Fredrik Haren",
    image: "/images/speakers/13.jpg",
    flag: "https://flagcdn.com/w80/se.png",
    country: "Sweden",
  },
  {
    company: "Marianna Pascal",
    image: "/images/speakers/14.jpg",
    flag: "/images/flags/flag-of-singapore.png",
    country: "Singapore",
  },
  {
    company: "Rael Bricker CSP",
    image: "/images/speakers/15.jpg",
    flag: "/images/flags/flag-of-australia.png",
    country: "Australia",
  },
  {
    company: "Afeef Hussain",
    image: "/images/speakers/16.jpg",
    flag: "/images/flags/flag-of-maldives.png",
    country: "Maldives",
  },
];

function SpeakerCard({ speaker }: { speaker: Speaker }) {
  return (
    <div className="group relative overflow-hidden rounded-[15px] aspect-[4/5] bg-[#111] border border-neutral-800 shadow-lg">
      {/* Speaker Image — served directly (unoptimized) to avoid Next image loader issues on 1.jpg */}
      <Image
        src={speaker.image}
        alt={speaker.company}
        fill
        unoptimized
        sizes="(max-width: 768px) 50vw, 300px"
        className="object-cover transition-transform duration-500 scale-[1.01] group-hover:scale-[1.05]"
      />

      {/* Top Right Country Flag */}
      <div className="absolute top-3 right-3 z-10 w-9 h-6 sm:w-11 sm:h-7 overflow-hidden rounded-[4px] border border-white/20 shadow-md">
        <ImageWithLoader
          src={speaker.flag}
          alt={speaker.country}
          fill
          unoptimized
          useSkeleton={false}
          className="object-cover"
        />
      </div>

      {/* Bottom Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent flex flex-col justify-end p-4">
        {/* Left Aligned Text */}
        <h3 className="text-base sm:text-lg md:text-xl font-bold text-white uppercase leading-tight tracking-wide">
          {speaker.company}
        </h3>
        <p className="text-[10px] sm:text-xs text-neutral-300 font-medium mt-0.5">
          {speaker.country}
        </p>
      </div>
    </div>
  );
}

export default function CorporateIndustry() {
  return (
    <section
      id="speakers"
      className="relative w-full overflow-hidden bg-black-primary text-white"
    >
      <div className="relative mx-auto w-full max-w-[1440px] px-4 md:px-6 pt-24 md:pt-28 flex flex-col items-center">
        <div className="max-w-5xl text-center">
          <h2 className="heading-1">
            SELECTED SPEAKERS FROM PAST EPISODES
          </h2>
        </div>
      </div>

      <div className="relative mt-8 md:mt-12 px-4 md:px-6 max-w-[1440px] mx-auto z-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6 relative z-10">
          {speakers.map((speaker) => (
            <SpeakerCard key={speaker.company} speaker={speaker} />
          ))}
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
