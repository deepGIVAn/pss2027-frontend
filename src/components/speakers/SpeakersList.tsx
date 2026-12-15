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
    id: "shiv-khera",
    name: "Shiv Khera",
    subtitle: "AUTHOR, EDUCATOR, BUSINESS CONSULTANT",
    roleLine: "Author, Educator, Business Consultant | Keynote Speaker",
    description: "AUTHOR, EDUCATOR,",
    highlight: "BUSINESS CONSULTANT",
    country: "India",
    flagSrc: "/images/flags/flag-of-india.webp",
    imageSrc: "/images/shiv-khera.png",
    modalImageSrc: "/images/shiv-khera.png",
    modalImageBg: "#000000",
    modalImageClassName:
      "object-cover object-top transition-transform duration-500 group-hover:scale-105",
    bgColor: "#000000",
    linkedinUrl: "https://www.linkedin.com/in/shiv-khera/",
    websiteUrl: "https://www.shivkhera.com/",
    imageClassName:
      "object-cover object-[32%_14%] origin-center scale-[1.22] translate-x-3 sm:translate-x-4 transition-transform duration-500 group-hover:scale-[1.28]",
    imageWrapClassName: "absolute inset-0",
    paragraphs: [
      "MR. SHIV KHERA is an Author, Educator, Business Consultant and a much sought-after speaker.",
      "He inspires and encourages individuals to realize their true potential. He has taken his dynamic personal messages to opposite sides of the globe, from the U.S. to Singapore. His 40 years of research and understanding has put millions on the path of growth and fulfillment.",
      "Over 15 million copies of his books have been sold globally including his international bestseller “You Can Win” in 21 languages.",
      "His clients include Lufthansa, HP, DHL, HSBC, Canon, Nestle, Philips, Mercedes, Johnson & Johnson, Metlife and many more.",
      "Tens of thousands have benefitted from his dynamic workshops internationally in over 20 countries and millions have heard him as a Keynote Speaker. He has appeared on numerous radio and television shows.",
      "Mr. Khera is the brand ambassador of Round Table Foundation. He has been honored by The Lions International and Rotary International.",
    ],
  },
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
  {
    id: "ilja-grzeskowitz",
    name: "Ilja Grzeskowitz, CSP",
    subtitle: "Keynote Speaker | Bestselling Author | Global Transformation Expert",
    description: "Keynote Speaker | Bestselling Author",
    highlight: "Global Transformation Expert",
    highlightSeparate: true,
    country: "Germany",
    flagSrc: "/images/flags/german-flag.avif",
    imageSrc: "/images/ilja-grzeskowitz.png",
    modalImageSrc: "/images/ilja-grzeskowitz.png",
    modalImageBg: "#000000",
    modalImageClassName:
      "object-cover object-[center_42%] scale-[1.12] origin-center translate-y-5 transition-transform duration-500 group-hover:scale-[1.16]",
    bgColor: "#000000",
    linkedinUrl: "https://www.linkedin.com/in/iljagee/",
    websiteUrl: "https://iljagee.com/",
    imageClassName:
      "object-contain object-bottom object-center scale-[1.08] transition-transform duration-500 group-hover:scale-[1.12]",
    imageWrapClassName: "absolute inset-x-3 top-0 bottom-0 sm:inset-x-4",
    paragraphs: [
      "Ilja Grzeskowitz, CSP has spent 17 years and 1200+ keynotes on five continents figuring out what it actually takes to build a lasting speaking business. As a bestselling author of 14 books in 7 languages and one of Europe's most sought-after keynote speakers, he has earned his place on stages across 27 countries, working with global brands like Allianz, Audi, BMW, Lufthansa, Mercedes, and Nespresso, alongside three-quarters of Germany's DAX companies.",
      "Long before the speaking career, he was Germany's youngest managing director, running ten locations for Karstadt, Hertie, Wertheim, and IKEA, leading thousands of employees through store closures, staff cuts, and permanent restructuring, with over 500 million euros in sales at stake. The kind of change that has real consequences.",
      "He is the founder of the Change Leaders Academy and a former guest lecturer at the Berlin School of Law and Economics and SRH University. His most recent book, \"Freedom Starts in Your Mind,\" became a SPIEGEL bestseller in 2025.",
      "When he is not speaking on a stage around the globe, he is passionate about playing golf (usually looking for his ball), rooting for his favourite football team HSV (despite everything), and enjoying a cup of coffee. Always black and lots of it. Some things simply never change.",
    ],
  },
  {
    id: "jonathan-low",
    name: "Jonathan Low, CSP",
    subtitle: "Global Conference Speaker & Global Chief Master Coach",
    description: "Global Conference Speaker",
    highlight: "Global Chief Master Coach",
    highlightSeparate: true,
    country: "Malaysia",
    flagSrc: "/images/flags/flag-of-malaysia.png",
    imageSrc: "/images/jonathan-low.webp",
    modalImageSrc: "/images/jonathan-low.webp",
    modalImageBg: "#000000",
    modalImageClassName:
      "object-cover object-[center_20%] scale-[1.05] origin-center transition-transform duration-500 group-hover:scale-110",
    bgColor: "#000000",
    linkedinUrl: "https://www.linkedin.com/in/JonathanLow/",
    websiteUrl: "https://www.JonathanLow.net/",
    websiteUrls: ["https://www.GlobalSuccessLearning.net/"],
    imageClassName:
      "object-contain object-bottom object-center scale-[1.06] -translate-y-3 sm:-translate-y-4 transition-transform duration-500 group-hover:scale-[1.1]",
    imageWrapClassName: "absolute inset-x-3 top-0 bottom-0 sm:inset-x-4",
    paragraphs: [
      "Jonathan Low is a Global Conference Speaker, Global Speaking Fellow and Certified Speaking Professional who has engaged audiences across 55+ countries and 220+ cities.",
      "Drawing on more than 36 years of leadership, sales, service and business experience, he is known for blending compelling stories, practical frameworks, and audience interaction to help leaders and professionals strengthen influence, performance and impact. Jonathan is also a Global Chief Master Coach (ICF MCC), international author and former President of the Global Speakers Federation.",
    ],
  },
  {
    id: "neerja-singh",
    name: "Neerja Singh",
    subtitle: "Six-time author | TEDx speaker",
    description: "Six-time author | TEDx speaker",
    highlight: "",
    country: "India",
    flagSrc: "/images/flags/flag-of-india.webp",
    imageSrc: "/images/neerja-singh.webp",
    modalImageSrc: "/images/neerja-singh.webp",
    modalImageBg: "#000000",
    modalImageClassName:
      "object-cover object-[center_14%] scale-[1.05] origin-center transition-transform duration-500 group-hover:scale-110",
    bgColor: "#000000",
    linkedinUrl: "https://www.linkedin.com/in/neerja-singh/",
    imageClassName:
      "object-cover object-[center_16%] origin-center scale-[1.05] transition-transform duration-500 group-hover:scale-[1.1]",
    imageWrapClassName: "absolute inset-0",
    paragraphs: [
      "Six-time author, TEDx speaker, and proof \"seenager\" beats \"senior citizen\" any day.",
      "ICF-credentialed coach, Oxford University Press Resource Person, and IIM Trichy executive alumna, with a University Gold Medal in Philosophy, she's coached multinationals, universities, and the armed forces on turning generational gaps into generational gains.",
      "Her mission: build the assets that get professional speakers the platforms they've earned because their messages hold the solutions, resolutions, mindset shifts, and answers the world needs.",
      "As GSF President (2026–2027), for Neerja, success isn't applause, it's what gets built when people stop worrying about who gets credit.",
    ],
  },
  {
    id: "dr-huzaifa-khorakiwala",
    name: "Dr. Huzaifa Khorakiwala",
    subtitle:
      "Executive Director, Wockhardt Ltd. | Founder, I Am Peacekeeper Movement",
    roleLine: "Championing Peace, Healthcare & Humanitarian Values",
    description: "Executive Director, Wockhardt Ltd.",
    highlight: "Founder, I Am Peacekeeper Movement",
    highlightSeparate: true,
    country: "India",
    flagSrc: "/images/flags/flag-of-india.webp",
    imageSrc: "/images/dr-huzaifa-khorakiwala.webp",
    modalImageSrc: "/images/dr-huzaifa-khorakiwala.webp",
    modalImageBg: "#000000",
    modalImageClassName:
      "object-cover object-[center_14%] scale-[1.05] origin-center transition-transform duration-500 group-hover:scale-110",
    bgColor: "#000000",
    linkedinUrl: "https://www.linkedin.com/in/huzaifakhorakiwala/",
    websiteUrl: "https://www.dr-huzaifa-khorakiwala.care",
    imageClassName:
      "object-cover object-top origin-top scale-[1.05] transition-transform duration-500 group-hover:scale-[1.1]",
    imageWrapClassName: "absolute inset-0",
    paragraphs: [
      "Dr. Huzaifa Khorakiwala is a prominent global humanitarian and peace advocate. He is the Founder of the impactful I Am Peacekeeper Movement, which unites over 1.8 million peacekeepers worldwide around seven core human values: Gratitude, Forgiveness, Love, Humility, Giving, Patience, and Truth.",
      "He serves as Executive Director of Wockhardt Limited, a global pharmaceutical and biotechnology company with interests in healthcare delivery. He is also CEO of the Wockhardt Foundation, a leading not-for-profit organization. Under his leadership, the Foundation’s flagship initiative, Mobile 1000, has delivered free primary healthcare to over 40 million underprivileged people in rural India over the last 12 years.",
      "Dr. Khorakiwala also chairs the Global Justice, Love & Peace Summit, which recently hosted 10 Nobel Peace Laureates in Dubai (April 2025) and unveiled the Peace Charter—a symbolic “Love Letter to Humanity.” He further leads Billionaires for Nobel Peace, an initiative promoting Nobel-inspired peace efforts globally.",
      "He is also Health Advisor to ex-Prime Minister of Guinea Bissau, His Excellency Rui Duarte Barros.",
      "A Yale MBA graduate and the eldest son of Indian billionaire Dr. Habil Khorakiwala, he has dedicated his life to uplifting the poor and advancing world peace. In recognition of his work, he has received more than 110 prestigious awards, including a Knighthood, 15 Honorary Doctorates, 3 D.Litt. degrees, and was named \"Man of the Year 2025\" by Prince Mario-Max Schaumburg-Lippe.",
    ],
  },
  {
    id: "taryn-lee-kearney",
    name: "Taryn-Lee Kearney, CSP",
    subtitle:
      "Psychology-Informed Leadership Expert | Global Speaker | Two-Time TEDx Speaker",
    description:
      "Psychology-Informed Leadership Expert | Global Speaker | Two-Time TEDx Speaker",
    highlight: "",
    country: "South Africa",
    flagSrc: "/images/flags/flag-of-south-africa.png",
    imageSrc: "/images/taryn-lee.webp",
    modalImageSrc: "/images/taryn-lee.webp",
    modalImageBg: "#000000",
    modalImageClassName:
      "object-cover object-[center_14%] scale-[1.05] origin-center transition-transform duration-500 group-hover:scale-110",
    bgColor: "#000000",
    linkedinUrl: "https://www.linkedin.com/in/tarynleekearney/",
    websiteUrl: "https://boardroomcouch.com/",
    imageClassName:
      "object-cover object-top origin-top scale-[1.05] transition-transform duration-500 group-hover:scale-[1.1]",
    imageWrapClassName: "absolute inset-0",
    paragraphs: [
      "Taryn-Lee Kearney, CSP, is a global speaker, facilitator and psychology-informed leadership expert who has engaged audiences across 20+ countries and more than 100 cities, helping leaders, teams and organisations strengthen human connection, emotional intelligence and workplace performance.",
      "As the youngest African to earn the Certified Speaking Professional (CSP) designation, Taryn-Lee brings a distinctive combination of behavioural psychology, emotional intelligence, storytelling, practical frameworks and high-energy audience interaction to the stage.",
    ],
  },
  {
    id: "anuj-sawhney",
    name: "Anuj Sawhney",
    subtitle: "Managing Director – Swiss Military Worldwide",
    description: "Managing Director – Swiss Military Worldwide",
    highlight: "",
    country: "India",
    flagSrc: "/images/flags/flag-of-india.webp",
    imageSrc: "/images/anuj-sawhney.webp",
    modalImageSrc: "/images/anuj-sawhney.webp",
    modalImageBg: "#000000",
    modalImageClassName:
      "object-cover object-[center_15%] scale-[1.02] origin-center transition-transform duration-500 group-hover:scale-110",
    bgColor: "#000000",
    imageClassName:
      "object-cover object-[center_20%] origin-center scale-[1.05] translate-y-5 transition-transform duration-500 group-hover:scale-[1.1]",
    imageWrapClassName: "absolute inset-0",
    paragraphs: [
      "Anuj Sawhney is Managing Director of Swiss Military Worldwide, a role he has held since 2006. With senior-level local and international experience across sectors, he brings strong strategic vision and a proven record of building and delivering sophisticated plans that support real business needs.",
      "Highly focused on full-lifecycle delivery to tight timescales and within budget, he leads across project management, risk, sales and marketing, supply chain, procurement and crisis situations — collaborating closely with teams to drive performance, change and growth.",
      "He holds a B.Com (Hons) in Management Studies from Delhi University and an MBA in Operations, Logistics and International Marketing from Vanderbilt University, USA.",
    ],
  },
  {
    id: "himanshi-singh",
    name: "Lt Col Himanshi Singh (Retd)",
    subtitle:
      "Army Veteran | National TV Personality | Leadership Keynote Speaker",
    description:
      "Army Veteran | National TV Personality | Leadership Keynote Speaker",
    highlight: "",
    country: "India",
    flagSrc: "/images/flags/flag-of-india.webp",
    imageSrc: "/images/himanshi-singh.avif",
    modalImageSrc: "/images/himanshi-singh.avif",
    modalImageBg: "#000000",
    modalImageClassName:
      "object-cover object-[center_14%] scale-[1.05] origin-center transition-transform duration-500 group-hover:scale-110",
    bgColor: "#000000",
    linkedinUrl: "https://www.linkedin.com/in/himanshi-singh-93526721b",
    imageClassName:
      "object-cover object-top origin-top scale-[1.05] transition-transform duration-500 group-hover:scale-[1.1]",
    imageWrapClassName: "absolute inset-0",
    paragraphs: [
      "Lt Col Himanshi Singh (Retd) is a distinguished military leader and a prominent voice in national security and geopolitical analysis. With extensive experience in leadership, strategy, and crisis management, she now bridges the gap between military discipline and civilian discourse, sharing insights on leadership and resilience that resonate with diverse audiences.",
    ],
  },
  {
    id: "chantelle-botha",
    name: "Chantelle Botha",
    subtitle: "The Choice Catalyst",
    description: "The Choice Catalyst",
    highlight: "",
    country: "South Africa",
    flagSrc: "/images/flags/flag-of-south-africa.png",
    imageSrc: "/images/chantelle-botha.avif",
    modalImageSrc: "/images/chantelle-botha.avif",
    modalImageBg: "#000000",
    modalImageClassName:
      "object-cover object-[center_14%] scale-[1.05] origin-center transition-transform duration-500 group-hover:scale-110",
    bgColor: "#000000",
    linkedinUrl: "https://www.linkedin.com/in/chantellebotha-confidence/",
    websiteUrl: "https://phoenixconfidence.com/",
    imageClassName:
      "object-cover object-top origin-top scale-[1.05] transition-transform duration-500 group-hover:scale-[1.1]",
    imageWrapClassName: "absolute inset-0",
    paragraphs: [
      "Chantelle Botha is an international speaker, author, and founder of Phoenix. She helps executives and high-performers look under the hood to navigate human complexity and build unshakeable confidence through relational integrity. Author of Phoenix Rising and Vice President of Virtual Speakers Association International, Chantelle empowers audiences to lead through conscious choice and embodied authority.",
    ],
  },
  {
    id: "aastha-tatia",
    name: "Aastha Tatia",
    subtitle:
      "Founder, Authentic Leadership Circle | Leadership Happiness Coach",
    roleLine: "TEDx Speaker | Author | Professional Speaker",
    description:
      "Founder, Authentic Leadership Circle | Leadership Happiness Coach",
    highlight: "",
    country: "India",
    flagSrc: "/images/flags/flag-of-india.webp",
    imageSrc: "/images/aastha-tatia.webp",
    modalImageSrc: "/images/aastha-tatia.webp",
    modalImageBg: "#000000",
    modalImageClassName:
      "object-cover object-top transition-transform duration-500 group-hover:scale-105",
    bgColor: "#000000",
    imageClassName:
      "object-cover object-[center_18%] origin-center scale-[1.05] transition-transform duration-500 group-hover:scale-[1.1]",
    imageWrapClassName: "absolute inset-0",
    linkedinUrl: "https://www.linkedin.com/in/aasthatatia",
    paragraphs: [
      "Aastha Tatia is the Founder of Authentic Leadership Circle and a Leadership Happiness Coach. She helps leaders who are tired of pretending and performing to stop and experience freedom and happiness by expressing themselves authentically.",
      "After a successful corporate career across Dubai and Mumbai, Aastha made a choice: to stop chasing success on the outside and start living in alignment with who she truly is. Today, she has worked with more than 5,000 leaders, including the U.S. Navy, helping them own their voice rather than suppressing it, thus stepping into their power.",
      "Aastha is a TEDx speaker, an author, and a professional speaker. After a 14-year break, Aastha has gone back to learning Kathak, a reminder that sometimes moving forward begins by reconnecting with your roots.",
    ],
  },
  {
    id: "vijay-sheshadri",
    name: "Vijay Sheshadri",
    subtitle: "Leadership Evangelist | Professional Speaker | Author",
    roleLine: "Three-time TEDx Speaker | Bestselling Author",
    description: "Leadership Evangelist | Professional Speaker | Author",
    highlight: "",
    country: "India",
    flagSrc: "/images/flags/flag-of-india.webp",
    imageSrc: "/images/vijay-sheshadri.webp",
    modalImageSrc: "/images/vijay-sheshadri.webp",
    modalImageBg: "#000000",
    modalImageClassName:
      "object-cover object-top transition-transform duration-500 group-hover:scale-105",
    bgColor: "#000000",
    imageClassName:
      "object-cover object-[center_18%] origin-center scale-[1.05] transition-transform duration-500 group-hover:scale-[1.1]",
    imageWrapClassName: "absolute inset-0",
    linkedinUrl: "https://www.linkedin.com/in/vijay-sheshadri",
    paragraphs: [
      "Vijay Sheshadri is a Leadership Evangelist, Professional Speaker and Author, who helps organizations and leaders rethink how they grow, lead and create impact.",
      "With over two decades of global leadership experience, Vijay is a former Director at Verizon, where he led large-scale transformation programs, built high-performing global teams and built innovative technology solutions. His leadership and innovation work has earned multiple awards.",
      "A three-time TEDx speaker, Vijay specializes on Modern Leadership and has delivered many impactful talks to professionals across industries. He is the bestselling author of The Gen Z Disconnect, exploring how leaders can bridge generational gaps and lead effectively in a changing workplace.",
      "An expert on generational intelligence, Modern leadership and having taken these insights to corporate stages, Vijay brings a distinctive perspective on leadership and audience connection. His talks combine storytelling, strategic clarity and practical frameworks that challenge thinking, inspire action and create impact.",
    ],
  },
  {
    id: "andrew-chow",
    name: "Andrew Chow CSP, MBA",
    subtitle: "Founder and CEO, AP Academy Pte Ltd",
    roleLine: "Certified Speaking Professional | AI, Personal Branding & Professional Speaking",
    description: "Founder and CEO, AP Academy Pte Ltd",
    highlight: "",
    country: "Singapore",
    flagSrc: "/images/flags/flag-of-singapore.png",
    imageSrc: "/images/andrew-chow.webp",
    modalImageSrc: "/images/andrew-chow.webp",
    modalImageBg: "#000000",
    modalImageClassName:
      "object-contain object-[center_28%] origin-center transition-transform duration-500 group-hover:scale-[1.03]",
    bgColor: "#000000",
    imageClassName:
      "object-contain object-[center_28%] origin-center scale-[0.92] transition-transform duration-500 group-hover:scale-[0.96]",
    imageWrapClassName: "absolute inset-0",
    linkedinUrl: "https://www.linkedin.com/in/ideasandrew/",
    paragraphs: [
      "Andrew Chow CSP, MBA is Founder and CEO of AP Academy Pte Ltd, a Singapore training and advisory firm. It focuses on AI, personal branding and professional speaking. He is a Certified Speaking Professional and Past President of Asia Professional Speakers Singapore. He is returning to its Executive Committee as Head of Professional Development. He has trained more than 100,000 professionals in over 20 countries. He has written, co-written or ghost-written seven books, including Personal Branding 247 and Angel Investing Unleashed. He has personally built more than 1,000 AI apps, agents and workflows. He has studied AI since the 1980s, when it was called expert systems. He builds what he teaches.",
    ],
  },
  {
    id: "harriet-russell",
    name: "Harriet L. Russell, M.S.",
    subtitle: "Cross Cultural Strategist",
    roleLine: "Author of Business Ease Overseas",
    description: "Cross Cultural Strategist",
    highlight: "",
    country: "United States",
    flagSrc: "/images/flags/flag-of-usa.svg",
    imageSrc: "/images/harriet-russel.webp",
    modalImageSrc: "/images/harriet-russel.webp",
    modalImageBg: "#000000",
    modalImageClassName:
      "object-contain object-[center_22%] origin-center transition-transform duration-500 group-hover:scale-[1.03]",
    bgColor: "#000000",
    imageClassName:
      "object-contain object-[center_22%] origin-center scale-[0.9] transition-transform duration-500 group-hover:scale-[0.94]",
    imageWrapClassName: "absolute inset-0",
    linkedinUrl: "https://www.linkedin.com/in/harrietrussell/",
    websiteUrl: "https://harrietrussell.com/",
    paragraphs: [
      "Harriet L. Russell is a cross cultural strategist. For 45 years, she has helped people work better together across cultures with less stress and more mindfulness. From New York’s Wall Street to ABC News translator at the G7 Economic Summit in Tokyo, to speaker-trainer in Belarus hosted by the U.S. State Department, she builds respect, trust and authentic leadership. Harriet has lived in 6 countries, founded a library in Kyrgyzstan, and speaks at global summits on cross cultural competence.",
      "Harriet’s signature book is Business Ease Overseas: Building Cross-Cultural Relationships That Last, which was selected to be in the U.S. Library of Congress.",
    ],
  },
  {
    id: "john-v-jayakumar",
    name: "John V Jayakumar",
    subtitle: "AI Strategist | Keynote Speaker | Author of Four Books on AI",
    roleLine: "CEO of Superposition® | Enterprise AI Trainer",
    description: "AI Strategist | Keynote Speaker | Author of Four Books on AI",
    highlight: "",
    country: "India",
    flagSrc: "/images/flags/flag-of-india.webp",
    imageSrc: "/images/john-v-jayakumar.webp",
    modalImageSrc: "/images/john-v-jayakumar.webp",
    modalImageBg: "#000000",
    modalImageClassName:
      "object-contain object-[center_18%] origin-center transition-transform duration-500 group-hover:scale-[1.03]",
    bgColor: "#000000",
    imageClassName:
      "object-contain object-[center_18%] origin-center scale-[1.02] transition-transform duration-500 group-hover:scale-[1.06]",
    imageWrapClassName: "absolute inset-0",
    paragraphs: [
      "John V Jayakumar believes that the most valuable slide in a speaker’s presentation could be the starting point for their next digital product.",
      "An AI consultant, enterprise AI trainer, and keynote speaker, John is the CEO of Superposition®, where he advises and trains organizations across the United States and India on AI strategy, AI agents, and enterprise adoption.",
      "With over three decades in technology, John spent 12 years at Verizon, rising from System Engineer to Delivery Head and leading large-scale digital transformation initiatives. He holds a US patent and is a recipient of the prestigious Verizon Credo Star (CIO Award).",
      "He has authored four books on AI, including AI for Keynote Speakers.",
      "John builds what he teaches. Using AI, he has built his own video editor, websites, and the tools that power his training business. Through 25X Academy, he empowers people with no programming background to turn their ideas into working digital products.",
      "John has served as the Membership Chair and Technology Chair of PSAI.",
    ],
  },
  {
    id: "ridha-al-ayad",
    name: "Ridha Al Ayad",
    subtitle: "Leadership & Legacy Speaker | The VOICE of Purpose & Legacy",
    roleLine: "Corporate Trainer | Former Airline Executive",
    description: "Leadership & Legacy Speaker | The VOICE of Purpose & Legacy",
    highlight: "",
    country: "Sri Lanka",
    flagSrc: "/images/flags/flag-of-sri-lanka.svg",
    imageSrc: "/images/ridha.webp",
    modalImageSrc: "/images/ridha.webp",
    modalImageBg: "#000000",
    modalImageClassName:
      "object-contain object-bottom origin-bottom transition-transform duration-500 group-hover:scale-[1.04]",
    bgColor: "#000000",
    imageClassName:
      "object-contain object-bottom origin-bottom scale-[1.18] translate-y-3 transition-transform duration-500 group-hover:scale-[1.22]",
    imageWrapClassName: "absolute inset-0",
    linkedinUrl: "https://www.linkedin.com/in/ridha-alayad-airlinespecialist/",
    websiteUrl: "http://www.ridhaalayad.com/",
    paragraphs: [
      "Ridha Al Ayad is a leadership speaker, corporate trainer, and former airline executive with three decades of experience in aviation. He holds an MSc in Strategic Marketing, writes the Style vs Substance newsletter, and developed the VOICE Framework™ to help leaders and speakers reflect on the legacy they leave through their choices and the people they influence.",
    ],
  },
  {
    id: "shridhar-sampath",
    name: "Shridhar Sampath",
    subtitle: "The Motivaluator",
    roleLine: "Motivational Speaker | CEO Coach | Corporate Educator",
    description: "The Motivaluator",
    highlight: "",
    country: "United Arab Emirates",
    flagSrc: "/images/flags/flag-of-uae.svg",
    imageSrc: "/images/shridhar.webp",
    modalImageSrc: "/images/shridhar.webp",
    modalImageBg: "#000000",
    modalImageClassName:
      "object-contain object-[center_26%] origin-center transition-transform duration-500 group-hover:scale-[1.03]",
    bgColor: "#000000",
    imageClassName:
      "object-contain object-[center_26%] origin-center scale-[0.9] -translate-y-3 transition-transform duration-500 group-hover:scale-[0.94]",
    imageWrapClassName: "absolute inset-0",
    linkedinUrl: "https://www.linkedin.com/in/motivaluateshridhar/",
    websiteUrl: "https://www.motivaluate.com/",
    paragraphs: [
      "Shridhar Sampath is a Coach to C-Suite executives managing over $300 Billion in market capitalization. He educates senior executives on Business Acumen, Leadership, Strategy and Finance. As a Motivational Speaker, he motivates senior executives on related topics and inspires them to seize the mantle and build a future worth emulating.",
      "Shridhar has a CPA from the USA and a CA from India. He is a Certified Master of the Leadership Challenge and a Certified facilitator of the Capsim Business Simulation.",
      "Shridhar is also a facilitator for Duke Corporate Education as a member of their Global Learning Resource Network and Adjunct faculty with the S.P. Jain School of Global Management teaching at their Mumbai, Singapore and Dubai campuses. He brings over 35 years of leadership experience and knowledge based on his experience in industry. He is passionate about developing Business Leadership skills amongst business owners, entrepreneurs and executives that has resulted in unparalleled financial profitability for the client, a positive mind-set for all employees and increased shareholder value.",
      "Shridhar's work experience spans Audit, FMCG and Oil & Gas service industries in a range of leadership roles. He has lived and worked in over 10 countries and his work and life has taken him to over 50 countries and he brings to bear this rich diverse experience in his programs. His last held position in the corporate world was the Eastern Hemisphere Financial controller of a large Oil & Gas service company managing their business operations and finance support functions.",
      "Shridhar Sampath is the founder and CEO of Motivaluate Consulting & Training FZ LLC, a company that offers a unique combination of People development with Business Strategy and Financial consultancy services. He is the author of \"Done is better than perfect\" - a collection of sixteen life lessons that have shaped his life. His clients come from diverse segments spanning Industrial, Engineering, manufacturing sectors to Banking and service companies.",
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
              <div className="relative z-20 m-3.5 sm:m-4 p-5 sm:p-6 rounded-[20px] bg-[#EAEAEA] border border-gray-300/80 flex flex-col items-center justify-center text-center min-h-[132px] sm:min-h-[148px] transition-colors duration-300 group-hover:bg-[#F2F2F2]">
                <h3 className="text-base sm:text-lg md:text-xl font-bold uppercase tracking-tight text-black leading-none whitespace-nowrap">
                  {speaker.name}
                </h3>

                <div className="mt-2 min-h-[52px] sm:min-h-[56px] flex flex-col items-center justify-center gap-1">
                  {speaker.description && (
                    <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-black/60 uppercase line-clamp-2 leading-relaxed">
                      {speaker.description}
                      {!speaker.highlightSeparate && speaker.highlight
                        ? ` ${speaker.highlight}`
                        : ""}
                    </p>
                  )}

                  {speaker.highlightSeparate && !!speaker.highlight && (
                    <p className="text-xs sm:text-[13px] font-semibold tracking-wide leading-relaxed line-clamp-2 text-black/60 uppercase">
                      {speaker.highlight}
                    </p>
                  )}
                </div>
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
