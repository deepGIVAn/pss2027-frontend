"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { IconX, IconWorld, IconMicrophone } from "@tabler/icons-react";

export interface SpeakerModalData {
  name: string;
  subtitle: string;
  /** Optional line under moniker, e.g. roles */
  roleLine?: string;
  country: string;
  flagSrc: string;
  imageSrc: string;
  /** Portrait used in the bio popup (falls back to imageSrc) */
  modalImageSrc?: string;
  /** object-* classes for popup photo framing */
  modalImageClassName?: string;
  linkedinUrl?: string;
  websiteUrl?: string;
  /** Extra site links shown in header only */
  websiteUrls?: string[];
  podcastUrl?: string;
  paragraphs: string[];
  talkTitle?: string;
  talkSubtitle?: string;
  talkParagraphs?: string[];
  bgColor?: string;
  modalHeaderBg?: string;
  modalImageBg?: string;
}

interface SpeakerModalProps {
  isOpen: boolean;
  onClose: () => void;
  speaker: SpeakerModalData | null;
}

const HIGHLIGHT_PHRASE =
  "READ THE FACE. READ THE PERSON. READ THE ROOM.";

/** Phrases to bold inside bio/talk body — key stats / titles only, all speakers */
const BOLD_PHRASES = [
  // Shiv Khera
  "40 years of research and understanding has put millions on the path of growth and fulfillment",
  "Over 15 million copies of his books have been sold globally",
  "international bestseller “You Can Win” in 21 languages",
  "dynamic workshops internationally in over 20 countries",
  // Maria Franzoni
  "over two decades on the buyer's side of the speaking industry",
  "CSA Celebrity Speakers and the London Speaker Bureau",
  "the only international speakerbureau.",
  "multi-million-pound international bureau, Maria Franzoni Ltd. (MFL)",
  "#1 bestseller The Bookability Formula™",
  "founding member and former co-chair of the European Association of Speaker Bureaus",
  "Founder and Chief Mentor at Speaking Business Academy",
  // Aastha Tatia
  "Founder of Authentic Leadership Circle",
  "more than 5,000 leaders",
  "including the U.S. Navy",
  "TEDx speaker",
  // Vijay Sheshadri
  "over two decades of global leadership experience",
  "former Director at Verizon",
  "three-time TEDx speaker",
  "bestselling author of The Gen Z Disconnect",
  // Andrew Chow
  "Founder and CEO of AP Academy Pte Ltd",
  "more than 100,000 professionals in over 20 countries",
  "more than 1,000 AI apps, agents and workflows",
  // Harriet L. Russell
  "For 45 years",
  "Business Ease Overseas",
  "U.S. Library of Congress",
  // John V Jayakumar
  "CEO of Superposition",
  "over three decades in technology",
  "12 years at Verizon",
  "four books on AI",
  // Ridha Al Ayad
  "three decades of experience in aviation",
  "VOICE Framework",
  // Shridhar Sampath
  "The Motivaluator",
  "Table of Eight",
  // Nick Jonsson
  "bestselling book, Executive Loneliness",
  "#28 Global Gurus Top 30 Coaching Professionals for 2026",
  "IRONMAN athlete",
  "founder of the Limitless Men's Community",
  // Ilja Grzeskowitz
  "17 years and 1200+ keynotes on five continents",
  "bestselling author of 14 books in 7 languages",
  "stages across 27 countries",
  "Germany's youngest managing director",
  "over 500 million euros in sales at stake",
  "SPIEGEL bestseller in 2025",
  // Jonathan Low
  "Global Speaking Fellow and Certified Speaking Professional",
  "55+ countries and 220+ cities",
  "more than 36 years of leadership, sales, service and business experience",
  "Global Chief Master Coach (ICF MCC)",
  "former President of the Global Speakers Federation",
  // Neerja Singh
  "Six-time author",
  "TEDx speaker",
  "ICF-credentialed coach",
  "Oxford University Press Resource Person",
  "IIM Trichy executive alumna",
  "University Gold Medal in Philosophy",
  "GSF President (2026–2027)",
  // Dr. Huzaifa Khorakiwala
  "I Am Peacekeeper Movement",
  "over 1.8 million peacekeepers",
  "seven core human values",
  "Executive Director of Wockhardt Limited",
  "CEO of the Wockhardt Foundation",
  "Mobile 1000",
  "over 40 million underprivileged people",
  "Global Justice, Love & Peace Summit",
  "10 Nobel Peace Laureates",
  "Peace Charter",
  "Billionaires for Nobel Peace",
  "Yale MBA graduate",
  "more than 110 prestigious awards",
  "Knighthood",
  "15 Honorary Doctorates",
  "Man of the Year 2025",
  // Taryn-Lee Kearney
  "20+ countries and more than 100 cities",
  "youngest African to earn the Certified Speaking Professional (CSP) designation",
  // Anuj Sawhney
  "Managing Director of Swiss Military Worldwide",
  "since 2006",
  "full-lifecycle delivery",
  "B.Com (Hons) in Management Studies from Delhi University",
  "MBA in Operations, Logistics and International Marketing from Vanderbilt University, USA",
  // Himanshi Singh
  "distinguished military leader",
  "national security and geopolitical analysis",
  "leadership, strategy, and crisis management",
  "military discipline and civilian discourse",
  "high-stakes military environments",
  "discipline of 'duty'",
  "influence of 'speech,'",
  // Chantelle Botha
  "international speaker, author, and founder of Phoenix",
  "unshakeable confidence through relational integrity",
  "Author of Phoenix Rising",
  "Vice President of Virtual Speakers Association International",
  "conscious choice and embodied authority",
] as const;

function LinkedInIcon() {
  return (
    <svg className="w-8 h-8 rounded-md" viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="4" fill="#0A66C2" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M6.94 5a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM5.5 9.5h2.88v9.5H5.5v-9.5zM13.44 9.5h-2.76v9.5h2.88v-4.9c0-2.71.74-3.52 2.37-3.52 1.6 0 1.77 1.25 1.77 3.63v4.79h2.88v-5.46c0-3.32-1.74-4.82-4.1-4.82-1.92 0-2.78 1.06-3.04 1.78h-.04V9.5z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span className="w-1.5 h-5 bg-[#007CBA] rounded-full shrink-0" />
      <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-wide">
        {children}
      </h3>
    </div>
  );
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Bold selected phrases inside a paragraph without changing wording */
function BoldPhrases({ text }: { text: string }) {
  const phrases = [...BOLD_PHRASES].sort((a, b) => b.length - a.length);
  const pattern = new RegExp(`(${phrases.map(escapeRegExp).join("|")})`, "g");
  const parts = text.split(pattern);
  const phraseSet = new Set<string>(BOLD_PHRASES);

  return (
    <>
      {parts.map((part, i) =>
        phraseSet.has(part) ? (
          <strong key={i} className="font-bold text-slate-900">
            {part}
          </strong>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

/** Renders text and highlights the talk mantra when present */
function HighlightedText({
  text,
  className = "",
  as: Tag = "p",
}: {
  text: string;
  className?: string;
  as?: "p" | "div";
}) {
  const lines = text.split("\n");
  const isMantraBlock =
    lines.length >= 3 &&
    lines.every((l) =>
      /^READ THE (FACE|PERSON|ROOM)\.?$/i.test(l.trim())
    );

  if (isMantraBlock || text.trim() === HIGHLIGHT_PHRASE) {
    return (
      <Tag
        className={`font-bold uppercase tracking-[0.12em] text-[#007CBA] leading-relaxed whitespace-pre-line ${className}`}
      >
        {text}
      </Tag>
    );
  }

  if (text.includes(HIGHLIGHT_PHRASE)) {
    const parts = text.split(HIGHLIGHT_PHRASE);
    return (
      <Tag className={className}>
        {parts.map((part, i) => (
          <React.Fragment key={i}>
            <BoldPhrases text={part} />
            {i < parts.length - 1 && (
              <span className="font-bold uppercase tracking-[0.08em] text-[#007CBA]">
                {HIGHLIGHT_PHRASE}
              </span>
            )}
          </React.Fragment>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={className}>
      <BoldPhrases text={text} />
    </Tag>
  );
}

export default function SpeakerModal({ isOpen, onClose, speaker }: SpeakerModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const headerBg = speaker?.modalHeaderBg || "#0A0B11";
  const imageBg = speaker?.modalImageBg || speaker?.bgColor || "#292A27";
  const popupImage = speaker?.modalImageSrc || speaker?.imageSrc;

  const sites = [
    ...(speaker?.websiteUrl ? [speaker.websiteUrl] : []),
    ...(speaker?.websiteUrls ?? []),
  ];

  return (
    <AnimatePresence>
      {isOpen && speaker && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 md:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.1 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${speaker.name} bio`}
            className="relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl h-[min(640px,85dvh)] sm:h-[min(680px,85dvh)]"
          >
            <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20">
              <button
                onClick={onClose}
                type="button"
                aria-label="Close modal"
                className="w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-colors shadow-sm backdrop-blur-md border border-white/15"
              >
                <IconX className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain custom-scrollbar">
              <div
                className="relative text-white p-6 sm:p-8 md:p-10 overflow-hidden"
                style={{ backgroundColor: headerBg }}
              >
                <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_85%_85%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

                <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8">
                  <div
                    className="relative w-36 h-36 sm:w-40 sm:h-40 md:w-44 md:h-44 rounded-2xl overflow-hidden shadow-lg shrink-0 ring-1 ring-white/10 group"
                    style={{ backgroundColor: imageBg }}
                  >
                    <Image
                      src={popupImage!}
                      alt={speaker.name}
                      fill
                      sizes="(max-width: 640px) 144px, 176px"
                      className={
                        speaker.modalImageClassName ||
                        "object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      }
                    />
                    <div className="absolute top-2.5 right-2.5 z-10" title={speaker.country}>
                      <Image
                        src={speaker.flagSrc}
                        alt={speaker.country}
                        width={30}
                        height={25}
                        className="object-cover rounded-[2px] shadow-sm"
                      />
                    </div>
                  </div>

                  <div className="flex-1 text-center sm:text-left flex flex-col justify-center min-w-0 pr-0 sm:pr-10">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white tracking-tight leading-tight">
                      {speaker.name}
                    </h2>

                    {speaker.subtitle && (
                      <p className="mt-2 text-sm sm:text-base font-semibold text-[#007CBA] leading-snug uppercase tracking-wide">
                        {speaker.subtitle}
                      </p>
                    )}

                    {speaker.roleLine && (
                      <p className="mt-1.5 text-xs sm:text-sm text-white/70 leading-snug">
                        {speaker.roleLine}
                      </p>
                    )}

                    <div className="mt-4 flex items-center justify-center sm:justify-start gap-3 flex-wrap">
                      {speaker.linkedinUrl && (
                        <a
                          href={speaker.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition-transform hover:scale-105"
                          aria-label="LinkedIn Profile"
                        >
                          <LinkedInIcon />
                        </a>
                      )}
                      {sites.map((url) => (
                        <a
                          key={url}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-300 hover:text-white transition-colors"
                          aria-label={url}
                          title={url.replace(/^https?:\/\//, "")}
                        >
                          <IconWorld className="w-7 h-7" />
                        </a>
                      ))}
                      {speaker.podcastUrl && (
                        <a
                          href={speaker.podcastUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#CEAC44] hover:opacity-80 transition-opacity"
                          aria-label="Podcast"
                        >
                          <IconMicrophone className="w-7 h-7" style={{ color: "#CEAC44" }} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white text-slate-900 p-6 sm:p-8 md:p-10 space-y-8 pb-10">
                <section>
                  <SectionTitle>Brief Profile</SectionTitle>
                  <div className="space-y-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                    {speaker.paragraphs.length === 0 ? (
                      <p className="text-slate-500 italic">Full bio coming soon.</p>
                    ) : (
                      speaker.paragraphs.map((p, idx) => (
                        <HighlightedText key={idx} text={p} />
                      ))
                    )}
                  </div>
                </section>

                {(speaker.talkTitle || speaker.talkParagraphs?.length) && (
                  <section>
                    <SectionTitle>The Talk</SectionTitle>

                    {speaker.talkTitle && (
                      <HighlightedText
                        text={speaker.talkTitle}
                        className="text-sm sm:text-base mb-2"
                      />
                    )}
                    {speaker.talkSubtitle && (
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
                        {speaker.talkSubtitle}
                      </p>
                    )}

                    {speaker.talkParagraphs && speaker.talkParagraphs.length > 0 && (
                      <div className="space-y-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                        {speaker.talkParagraphs.map((p, idx) => (
                          <HighlightedText key={idx} text={p} />
                        ))}
                      </div>
                    )}
                  </section>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
