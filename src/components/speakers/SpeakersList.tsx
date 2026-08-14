"use client";

import React, { useState } from "react";
import Image from "next/image";
import SpeakerModal, { SpeakerModalData } from "./SpeakerModal";
import Button from "../common/Button";

interface SpeakerItem extends SpeakerModalData {
  id: string;
  bgColor: string;
  glowColor: string;
}

const SPEAKERS_DATA: SpeakerItem[] = [
  {
    id: "maria-franzoni",
    name: "Maria Franzoni",
    subtitle: "FORMER INTERNATIONAL SPEAKER BUREAU OWNER AND AGENT, AUTHOR OF THE BOOKABILITY FORMULA™",
    country: "United Kingdom",
    flagSrc: "/images/flags/flag-of-the-united-kingdom.png",
    imageSrc: "/images/maria_franzoni.avif",
    bgColor: "#000000",
    glowColor: "rgba(206, 172, 68, 0.85)",
    linkedinUrl: "https://uk.linkedin.com/in/mariafranzoni",
    websiteUrl: "https://www.mariafranzoni.me/",
    podcastUrl: "https://speakingbusiness.libsyn.com",
    paragraphs: [
      "Maria Franzoni has spent over two decades on the buyer's side of the speaking industry, deciding which speakers get booked and which don't.",
      "She has held senior positions with two of Europe's leading bureaus: CSA Celebrity Speakers and the London Speaker Bureau, named by the New York Times as \"the only international speakerbureau.\" In 2007 she founded her own multi-million-pound international bureau, Maria Franzoni Ltd. (MFL).",
      "Over the years she has worked with some of the most recognised names in the speaking world, including Neil Armstrong, Anita Roddick, Richard Branson, Nassim Nicholas Taleb and NikkiLauda, among many others.",
      "Today Maria works with speakers, speaker agents and bureau teams to help them grow their speaking businesses: more bookings, higher fees, profitable operations. She is the authorof the #1 bestseller The Bookability Formula™ - What the 1% most booked speakers do (and you can too).",
      "She is a founding member and former co-chair of the European Association of Speaker Bureaus and Founder and Chief Mentor at Speaking Business Academy, where her team provides trainingfor speakers, experts and bureau agents.",
      "Maria also hosts the Speaking Business podcast, bringing in trusted experts to share tactics and strategies for getting more bookings.",
    ],
  },
];

export default function SpeakersList() {
  const [selectedSpeaker, setSelectedSpeaker] = useState<SpeakerModalData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (speaker: SpeakerModalData) => {
    setSelectedSpeaker(speaker);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedSpeaker(null);
  };

  return (
    <section className="w-full text-white py-16 md:py-24 lg:py-28 px-4 md:px-6">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-10 md:gap-14">
        {SPEAKERS_DATA.map((speaker) => (
          <div
            key={speaker.id}
            className="relative w-full rounded-[24px] overflow-hidden shadow-2xl min-h-[380px] sm:min-h-[440px] md:min-h-[600px] flex flex-col justify-between"
            style={{ backgroundColor: speaker.bgColor }}
          >
            {/* Background Image Container with Bottom Gradient */}
            <div className="absolute inset-0 z-0">
              <Image
                src={speaker.imageSrc}
                alt={speaker.name}
                fill
                priority
                className="object-contain object-bottom lg:object-[10%_bottom] xl:object-[20%_bottom] scale-100 lg:scale-95 xl:scale-105 origin-bottom"
              />
              {/* Bottom Ellipse Glow Gradient */}
              <div
                className="absolute bottom-0 left-0 right-0 h-[140px] sm:h-[200px] z-10 pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse 80% 100% at 50% 100%, ${speaker.glowColor} 0%, ${speaker.glowColor.replace('0.85', '0.4')} 45%, transparent 100%)`,
                }}
              />
              {/* Dark overlay on right side for high contrast text readability */}
              <div
                className="absolute inset-0 z-10 pointer-events-none"
                style={{
                  background: `linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.4) 60%, rgba(0, 0, 0, 0.6) 100%)`,
                }}
              />
            </div>

            {/* Mobile-only Top Right Flag Badge (Flag Only, No Text) */}
            <div className="sm:hidden absolute top-4 right-4 z-30 inline-flex items-center">
              <Image
                src={speaker.flagSrc}
                alt={speaker.country}
                width={40}
                height={40}
                className="object-cover rounded-[2px]"
              />
            </div>

            {/* Content Overlay */}
            <div className="absolute inset-0 z-20 flex flex-col justify-end lg:justify-center items-center lg:items-end p-6 sm:p-8 md:p-10 lg:p-12 xl:p-16">
              <div className="w-full max-w-sm sm:max-w-md lg:max-w-md xl:max-w-xl flex flex-col items-center text-center lg:mr-4 xl:mr-8">
                {/* Desktop/Tablet Centered Pill Badge */}
                <div className="hidden sm:inline-flex mb-3 md:mb-4 items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-slate-900 font-semibold text-xs sm:text-sm tracking-wide shadow-md">
                  <Image
                    src={speaker.flagSrc}
                    alt={speaker.country}
                    width={30}
                    height={25}
                    className="object-cover rounded-[2px]"
                  />
                  <span>{speaker.country}</span>
                </div>

                <h2 className="text-2xl sm:text-4xl lg:text-4xl xl:text-6xl font-bold uppercase tracking-tight text-white drop-shadow-md leading-tight">
                  {speaker.name}
                </h2>

                <p className="mt-2 md:mt-3 text-[11px] sm:text-xs lg:text-sm xl:text-base font-semibold tracking-[0.18em] text-neutral-200 uppercase drop-shadow-sm leading-relaxed">
                  {typeof speaker.subtitle === 'string' && speaker.subtitle.includes("AUTHOR OF THE BOOKABILITY FORMULA™") ? (
                    <>
                      {speaker.subtitle.replace("AUTHOR OF THE BOOKABILITY FORMULA™", "")}
                      <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#E3C770] via-[#F5E2A3] to-[#E3C770]">
                        AUTHOR OF THE BOOKABILITY FORMULA™
                      </span>
                    </>
                  ) : (
                    speaker.subtitle
                  )}
                </p>

                {/* View Bio Button Component */}
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={() => handleOpenModal(speaker)}
                  className="mt-5 sm:mt-6 px-6"
                >
                  View Bio & Details
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Reusable Speaker Modal */}
      <SpeakerModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        speaker={selectedSpeaker}
      />
    </section>
  );
}
