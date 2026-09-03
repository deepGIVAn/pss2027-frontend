"use client";

import Image from "next/image";
import { useState } from "react";
import SpeakerModal, { SpeakerModalData } from "./SpeakerModal";

type SpeakerItem = SpeakerModalData & {
  id: string;
  description?: string;
  highlight: string;
  highlightSeparate?: boolean;
  bgColor?: string;
  imageClassName?: string;
  imageWrapClassName?: string;
};

export const SPEAKERS_DATA: SpeakerItem[] = [
  {
    id: "maria-franzoni",
    name: "Maria Franzoni",
    subtitle:
      "FORMER INTERNATIONAL SPEAKER BUREAU OWNER AND AGENT, AUTHOR OF THE BOOKABILITY FORMULA™",
    description: "FORMER INTERNATIONAL SPEAKER BUREAU OWNER AND AGENT,",
    highlight: "AUTHOR OF THE BOOKABILITY FORMULA™",
    country: "United Kingdom",
    flagSrc: "/images/flags/flag-of-the-united-kingdom.png",
    imageSrc: "/images/maria_franzoni.avif",
    bgColor: "#000000",
    linkedinUrl: "https://uk.linkedin.com/in/mariafranzoni",
    websiteUrl: "https://www.mariafranzoni.me/",
    podcastUrl: "https://speakingbusiness.libsyn.com",
    imageClassName:
      "object-cover object-bottom origin-bottom transition-transform duration-500 group-hover:scale-105",
    paragraphs: [
      "Maria Franzoni has spent over two decades on the buyer's side of the speaking industry, deciding which speakers get booked and which don't.",
      "She has held senior positions with two of Europe's leading bureaus: CSA Celebrity Speakers and the London Speaker Bureau, named by the New York Times as \"the only international speakerbureau.\" In 2007 she founded her own multi-million-pound international bureau, Maria Franzoni Ltd. (MFL).",
      "Over the years she has worked with some of the most recognised names in the speaking world, including Neil Armstrong, Anita Roddick, Richard Branson, Nassim Nicholas Taleb and NikkiLauda, among many others.",
      "Today Maria works with speakers, speaker agents and bureau teams to help them grow their speaking businesses: more bookings, higher fees, profitable operations. She is the authorof the #1 bestseller The Bookability Formula™ - What the 1% most booked speakers do (and you can too).",
      "She is a founding member and former co-chair of the European Association of Speaker Bureaus and Founder and Chief Mentor at Speaking Business Academy, where her team provides trainingfor speakers, experts and bureau agents.",
      "Maria also hosts the Speaking Business podcast, bringing in trusted experts to share tactics and strategies for getting more bookings.",
    ],
  },
  {
    id: "eytan-segev",
    name: "Eytan Segev, CSP",
    subtitle: "THE FACE READER",
    roleLine: "Human Intelligence Expert | International Profiler",
    highlight: "The Human Intelligence Advantage in an AI World",
    highlightSeparate: true,
    country: "Israel",
    flagSrc: "/images/flags/flag-of-israel.png",
    imageSrc: "/images/eytan.webp",
    modalImageSrc: "/images/eytan-popup.png",
    modalImageBg: "#152238",
    modalImageClassName:
      "object-cover object-top transition-transform duration-500 group-hover:scale-105",
    bgColor: "#000000",
    imageClassName:
      "object-cover object-bottom origin-bottom translate-y-1 transition-transform duration-500 group-hover:scale-105",
    linkedinUrl: "https://www.linkedin.com/in/eytansegev/",
    websiteUrl: "https://eytansegev.me",
    websiteUrls: ["https://bodylanguage.college"],
    paragraphs: [
      "Eytan Segev, CSP, known as “The Face Reader,” is an international keynote speaker, profiler and Human Intelligence expert who has spent 20 years decoding people.",
      "After more than 150,000 face readings and 690+ keynotes and workshops, Eytan has developed a unique ability to reveal what people communicate before they even speak.",
      "Combining face reading, body language, behavioral profiling and technology, Eytan creates highly interactive experiences where audiences don’t just hear about Human Intelligence — they experience it live.",
      "He is also a VSAI Board Member and Co-Founder of PSA Israel.",
    ],
  },
  {
    id: "nick-jonsson",
    name: "Nick Jonsson",
    subtitle: "The Vulnerability and Connection Expert",
    highlight:
      "International Keynote Speaker, Bestselling Author, Executive Coach",
    highlightSeparate: true,
    country: "Singapore",
    flagSrc: "/images/flags/flag-of-singapore.png",
    imageSrc: "/images/nick3.webp",
    modalImageSrc: "/images/nick2.webp",
    modalImageBg: "#000000",
    modalImageClassName:
      "object-cover object-top transition-transform duration-500 group-hover:scale-105",
    bgColor: "#000000",
    linkedinUrl: "https://www.linkedin.com/in/nick-jonsson/",
    websiteUrl: "https://www.nickjonsson.com/",
    imageClassName:
      "object-cover object-[53%_top] origin-top -translate-y-1 sm:-translate-y-2 -translate-x-1.5 sm:-translate-x-2 scale-[1.32] sm:scale-[1.35] transition-transform duration-500 group-hover:scale-[1.40]",
    imageWrapClassName: "absolute inset-0",
    paragraphs: [
      "Nick Jonsson is an international keynote speaker, bestselling author, executive coach, counsellor and psychotherapist, and a leading advocate for mental health and authentic human connection. His bestselling book, Executive Loneliness, draws on his personal journey from executive isolation and addiction to recovery, purpose and service.",
      "Recognised as #28 Global Gurus Top 30 Coaching Professionals for 2026, Nick helps leaders and organisations use vulnerability to strengthen connection, wellbeing and sustainable performance. He is also an accomplished IRONMAN athlete and the founder of the Limitless Men's Community, where he supports men in building lives grounded in authenticity, accountability and connection.",
    ],
  },
];

export default function SpeakersList() {
  const [selectedSpeaker, setSelectedSpeaker] = useState<SpeakerItem | null>(null);

  const handleOpenModal = (speaker: SpeakerItem) => setSelectedSpeaker(speaker);
  const handleCloseModal = () => setSelectedSpeaker(null);

  return (
    <section className="w-full text-white py-12 md:py-16 lg:py-24 px-4 md:px-6">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SPEAKERS_DATA.map((speaker) => (
            <div
              key={speaker.id}
              onClick={() => handleOpenModal(speaker)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleOpenModal(speaker);
                }
              }}
              className="relative w-full rounded-[24px] sm:rounded-[28px] overflow-hidden min-h-[520px] sm:min-h-[560px] flex flex-col justify-end border border-white/10 hover:border-white/30 transition-all duration-300 group cursor-pointer"
              style={{ backgroundColor: speaker.bgColor || "#000000" }}
            >
              {/* Speaker Photo Layer */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <div className={speaker.imageWrapClassName || "absolute inset-0"}>
                  <Image
                    src={speaker.imageSrc}
                    alt={speaker.name}
                    fill
                    unoptimized
                    priority
                    className={speaker.imageClassName}
                  />
                </div>

                {/* Bottom to top gradient (40% height) */}
                <div className="absolute bottom-0 left-0 right-0 h-[40%] z-10 pointer-events-none bg-gradient-to-t from-black via-black/60 to-transparent" />
              </div>

              {/* Top Flag (Right side, Flag only) */}
              <div className="absolute top-5 right-5 sm:top-6 sm:right-6 z-20 inline-flex items-center overflow-hidden rounded-[3px] bg-white ring-1 ring-white/30">
                <Image
                  src={speaker.flagSrc}
                  alt={speaker.country}
                  title={speaker.country}
                  width={36}
                  height={24}
                  unoptimized
                  className="object-cover"
                />
              </div>

              {/* Bottom Content Box: Light grey with border radius */}
              <div className="relative z-20 m-3.5 sm:m-4 p-5 sm:p-6 rounded-[20px] bg-[#EAEAEA] border border-gray-300/80 flex flex-col items-center text-center transition-colors duration-300 group-hover:bg-[#F2F2F2]">
                <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-black leading-tight">
                  {speaker.name}
                </h3>

                {speaker.description && (
                  <p className="mt-2 text-xs sm:text-[13px] font-semibold tracking-wide text-black/60 uppercase line-clamp-2 leading-relaxed">
                    {speaker.description}
                    {!speaker.highlightSeparate && ` ${speaker.highlight}`}
                  </p>
                )}

                {speaker.highlightSeparate && (
                  <p
                    className={`${
                      speaker.description ? "mt-1" : "mt-2"
                    } text-xs sm:text-[13px] font-semibold tracking-wide leading-relaxed line-clamp-2 text-black/60 uppercase`}
                  >
                    {speaker.highlight}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <SpeakerModal
        isOpen={!!selectedSpeaker}
        onClose={handleCloseModal}
        speaker={selectedSpeaker}
      />
    </section>
  );
}
