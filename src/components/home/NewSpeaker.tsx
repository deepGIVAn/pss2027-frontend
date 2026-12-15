"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  IconCalendar,
  IconChevronLeft,
  IconChevronRight,
  IconMapPin,
} from "@tabler/icons-react";

type SpeakerSlide = {
  id: string;
  name: string;
  thumbName?: string;
  imageSrc: string;
  thumbSrc: string;
  country: string;
  flagSrc: string;
  date: string;
  location: string;
  description: string;
  highlight: string;
  /** When true, highlight renders on its own line under the description */
  highlightSeparate?: boolean;
  bgColor: string;
  accent: string;
  accentSoft: string;
  glowColor: string;
  /** Progress ring on active thumbnail; falls back to accent */
  progressColor?: string;
  highlightFrom: string;
  highlightVia: string;
  highlightTo: string;
  imageClassName?: string;
  imageWrapClassName?: string;
  thumbClassName?: string;
  overlayBackground?: string;
  overlayClassName?: string;
  mobileOverlayBackground?: string;
  mobileOverlayClassName?: string;
};

const SLIDE_MS = 6000;

const SPEAKERS: SpeakerSlide[] = [
  {
    id: "shiv-khera",
    name: "Shiv Khera",
    imageSrc: "/images/shiv-khera.png",
    thumbSrc: "/images/shiv-khera-thumb-v2.webp",
    country: "India",
    flagSrc: "/images/flags/flag-of-india.webp",
    date: "9-10th JAN 2027",
    location: "New Delhi",
    description: "AUTHOR, EDUCATOR,",
    highlight: "BUSINESS CONSULTANT",
    bgColor: "#000000",
    accent: "#007CBA",
    accentSoft: "rgba(0, 124, 186, 0.4)",
    glowColor: "rgba(0, 124, 186, 0.85)",
    progressColor: "#007CBA",
    highlightFrom: "#E3C770",
    highlightVia: "#F5E2A3",
    highlightTo: "#CEAC44",
    overlayClassName: "h-[140px] sm:h-[200px]",
    overlayBackground:
      "radial-gradient(ellipse 80% 100% at 50% 100%, #007CBA 0%, rgba(0, 124, 186, 0.4) 45%, transparent 100%)",
    imageClassName:
      "object-cover object-[36%_28%] origin-top scale-[1.12] sm:scale-[1.1] lg:scale-[1.14] xl:scale-[1.16]",
    imageWrapClassName:
      "absolute top-[30px] bottom-0 left-0 right-0 lg:left-4 xl:left-8 lg:right-auto lg:w-[52%] xl:w-[48%]",
    thumbClassName:
      "object-cover object-center",
  },
  {
    id: "maria-franzoni",
    name: "Maria Franzoni",
    imageSrc: "/images/maria_franzoni.avif",
    thumbSrc: "/images/maria_franzoni.avif",
    country: "United Kingdom",
    flagSrc: "/images/flags/flag-of-the-united-kingdom.png",
    date: "9-10th JAN 2027",
    location: "New Delhi",
    description: "FORMER INTERNATIONAL SPEAKER BUREAU OWNER AND AGENT,",
    highlight: "AUTHOR OF THE BOOKABILITY FORMULA™",
    bgColor: "#000000",
    accent: "#CEAC44",
    accentSoft: "rgba(206, 172, 68, 0.4)",
    glowColor: "rgba(206, 172, 68, 0.85)",
    highlightFrom: "#E3C770",
    highlightVia: "#F5E2A3",
    highlightTo: "#E3C770",
    imageClassName:
      "object-contain object-bottom lg:object-[10%_bottom] xl:object-[20%_bottom] scale-100 lg:scale-95 xl:scale-105 origin-bottom",
  },
  {
    id: "nick-jonsson",
    name: "Nick Jonsson",
    imageSrc: "/images/nick3.webp",
    thumbSrc: "/images/nick3.webp",
    country: "Singapore",
    flagSrc: "/images/flags/flag-of-singapore.png",
    date: "9-10th JAN 2027",
    location: "New Delhi",
    description: "The Vulnerability and Connection Expert",
    highlight:
      "International Keynote Speaker, Bestselling Author, Executive Coach, Counsellor and Psychotherapist",
    highlightSeparate: true,
    bgColor: "#000000",
    accent: "#9B8DC4",
    accentSoft: "rgba(235, 231, 245, 0.45)",
    glowColor: "rgba(235, 231, 245, 0.9)",
    progressColor: "#9B8DC4",
    highlightFrom: "#ebe7f5",
    highlightVia: "#F5F2FB",
    highlightTo: "#C8BEDD",
    imageClassName:
      "object-cover object-top origin-top scale-[1.12] sm:scale-110 lg:scale-[1.16] -translate-y-3 sm:-translate-y-5 lg:-translate-y-10 transition-transform duration-500",
    imageWrapClassName:
      "absolute inset-0 lg:inset-y-0 lg:left-8 xl:left-12 lg:right-auto lg:w-[48%] xl:w-[46%] [mask-image:linear-gradient(to_bottom,black_70%,transparent_98%)] [-webkit-mask-image:linear-gradient(to_bottom,black_70%,transparent_98%)]",
  },
  {
    id: "ilja-grzeskowitz",
    name: "Ilja Grzeskowitz, CSP",
    thumbName: "Ilja Grzeskowitz",
    imageSrc: "/images/ilja-grzeskowitz.png",
    thumbSrc: "/images/ilja-grzeskowitz.png",
    country: "Germany",
    flagSrc: "/images/flags/german-flag.avif",
    date: "9-10th JAN 2027",
    location: "New Delhi",
    description: "Keynote Speaker | Bestselling Author",
    highlight: "Global Transformation Expert",
    highlightSeparate: true,
    bgColor: "#000000",
    accent: "#5B7CBA",
    accentSoft: "rgba(10, 29, 64, 0.45)",
    glowColor: "rgba(10, 29, 64, 0.9)",
    progressColor: "#5B7CBA",
    highlightFrom: "#FFE9A8",
    highlightVia: "#FFF4CC",
    highlightTo: "#E3C770",
    overlayClassName: "h-[140px] sm:h-[200px]",
    overlayBackground:
      "radial-gradient(ellipse 80% 100% at 50% 100%, #0A1D40 0%, rgba(10, 29, 64, 0.45) 45%, transparent 100%)",
    imageClassName:
      "object-cover object-[center_22%] sm:object-contain sm:object-bottom sm:object-center sm:translate-y-5 lg:translate-y-6",
    imageWrapClassName:
      "absolute inset-0 sm:inset-y-0 sm:left-4 sm:right-4 lg:left-8 xl:left-10 lg:right-auto lg:w-[48%] xl:w-[44%]",
    thumbClassName:
      "object-cover object-[center_28%] scale-[0.95] origin-center translate-y-1",
  },
  {
    id: "jonathan-low",
    name: "Jonathan Low, CSP",
    thumbName: "Jonathan Low",
    imageSrc: "/images/jonathan-low.webp",
    thumbSrc: "/images/jonathan-low.webp",
    country: "Malaysia",
    flagSrc: "/images/flags/flag-of-malaysia.png",
    date: "9-10th JAN 2027",
    location: "New Delhi",
    description: "Global Conference Speaker",
    highlight: "Global Chief Master Coach",
    highlightSeparate: true,
    bgColor: "#000000",
    accent: "#3C81CF",
    accentSoft: "rgba(4, 47, 106, 0.45)",
    glowColor: "rgba(4, 47, 106, 0.9)",
    progressColor: "#3C81CF",
    highlightFrom: "#FFE9A8",
    highlightVia: "#FFF4CC",
    highlightTo: "#E3C770",
    overlayClassName: "h-[140px] sm:h-[200px]",
    overlayBackground:
      "radial-gradient(ellipse 80% 100% at 50% 100%, #042F6A 0%, rgba(4, 47, 106, 0.45) 45%, transparent 100%)",
    imageClassName:
      "object-cover object-[center_16%] sm:object-contain sm:object-bottom sm:object-center sm:scale-100",
    imageWrapClassName:
      "absolute inset-0 sm:inset-y-0 sm:left-4 sm:right-4 lg:left-8 xl:left-10 lg:right-auto lg:w-[48%] xl:w-[44%]",
    thumbClassName:
      "object-cover object-[center_18%] scale-[1.05] origin-center",
  },
  {
    id: "neerja-singh",
    name: "Neerja Singh",
    imageSrc: "/images/neerja-singh.webp",
    thumbSrc: "/images/neerja-singh.webp",
    country: "India",
    flagSrc: "/images/flags/flag-of-india.webp",
    date: "9-10th JAN 2027",
    location: "New Delhi",
    description: "Six-time author | TEDx speaker",
    highlight: "",
    bgColor: "#000000",
    accent: "#C4B5FD",
    accentSoft: "rgba(123, 107, 181, 0.4)",
    glowColor: "rgba(123, 107, 181, 0.85)",
    progressColor: "#C4B5FD",
    highlightFrom: "#E8DEFF",
    highlightVia: "#C4B5FD",
    highlightTo: "#A78BFA",
    mobileOverlayClassName: "h-[170px] sm:hidden",
    mobileOverlayBackground:
      "radial-gradient(ellipse 85% 100% at 50% 100%, rgba(0, 0, 0, 0.72) 0%, rgba(33, 16, 80, 0.4) 48%, transparent 100%)",
    imageClassName:
      "object-cover object-[center_18%] sm:object-contain sm:object-bottom sm:object-center",
    imageWrapClassName:
      "absolute inset-0 sm:inset-y-0 sm:left-4 sm:right-4 lg:left-8 xl:left-10 lg:right-auto lg:w-[48%] xl:w-[44%]",
    thumbClassName:
      "object-cover object-[center_12%] scale-[1.08] origin-center",
  },
  {
    id: "dr-huzaifa-khorakiwala",
    name: "Dr. Huzaifa Khorakiwala",
    thumbName: "Huzaifa Khorakiwala",
    imageSrc: "/images/dr-huzaifa-khorakiwala.webp",
    thumbSrc: "/images/dr-huzaifa-khorakiwala.webp",
    country: "India",
    flagSrc: "/images/flags/flag-of-india.webp",
    date: "9-10th JAN 2027",
    location: "New Delhi",
    description: "Executive Director, Wockhardt Ltd.",
    highlight: "Founder, I Am Peacekeeper Movement",
    highlightSeparate: true,
    bgColor: "#000000",
    accent: "#E3C770",
    accentSoft: "rgba(227, 199, 112, 0.4)",
    glowColor: "rgba(227, 199, 112, 0.85)",
    progressColor: "#E3C770",
    highlightFrom: "#FFE9A8",
    highlightVia: "#FFF4CC",
    highlightTo: "#CEAC44",
    overlayClassName: "h-[140px] sm:h-[200px]",
    overlayBackground:
      "radial-gradient(ellipse 80% 100% at 50% 100%, rgba(206, 172, 68, 0.85) 0%, rgba(227, 199, 112, 0.4) 45%, transparent 100%)",
    imageClassName:
      "object-cover object-[center_16%] scale-[1.05] sm:object-contain sm:object-bottom sm:object-center sm:scale-100 origin-center",
    imageWrapClassName:
      "absolute inset-0 sm:inset-y-0 sm:left-4 sm:right-4 lg:left-8 xl:left-10 lg:right-auto lg:w-[48%] xl:w-[44%]",
    thumbClassName:
      "object-cover object-[center_12%] scale-[1.08] origin-center",
  },
  {
    id: "taryn-lee-kearney",
    name: "Taryn-Lee Kearney, CSP",
    thumbName: "Taryn-Lee Kearney",
    imageSrc: "/images/taryn-lee.webp",
    thumbSrc: "/images/taryn-lee.webp",
    country: "South Africa",
    flagSrc: "/images/flags/flag-of-south-africa.png",
    date: "9-10th JAN 2027",
    location: "New Delhi",
    description: "Psychology-Informed Leadership Expert | Global Speaker | Two-Time TEDx Speaker",
    highlight: "",
    bgColor: "#000000",
    accent: "#3B6FD9",
    accentSoft: "rgba(59, 111, 217, 0.4)",
    glowColor: "rgba(59, 111, 217, 0.85)",
    progressColor: "#3B6FD9",
    highlightFrom: "#7BA3F0",
    highlightVia: "#A8C4F7",
    highlightTo: "#3B6FD9",
    overlayClassName: "h-[140px] sm:h-[200px]",
    overlayBackground:
      "radial-gradient(ellipse 80% 100% at 50% 100%, rgba(59, 111, 217, 0.85) 0%, rgba(59, 111, 217, 0.4) 45%, transparent 100%)",
    imageClassName:
      "object-cover object-[center_18%] scale-[1.08] translate-y-[56px] sm:object-contain sm:object-bottom sm:object-center sm:scale-[1.08] sm:translate-y-[56px] lg:scale-[1.1] xl:scale-[1.12] origin-bottom",
    imageWrapClassName:
      "absolute inset-0 sm:inset-y-0 sm:left-2 sm:right-2 lg:left-4 xl:left-6 lg:right-auto lg:w-[56%] xl:w-[52%]",
    thumbClassName:
      "object-cover object-[center_12%] scale-[1.08] origin-center",
  },
  {
    id: "anuj-sawhney",
    name: "Anuj Sawhney",
    imageSrc: "/images/anuj-sawhney.webp",
    thumbSrc: "/images/anuj-sawhney.webp",
    country: "India",
    flagSrc: "/images/flags/flag-of-india.webp",
    date: "9-10th JAN 2027",
    location: "New Delhi",
    description: "Managing Director – Swiss Military Worldwide",
    highlight: "",
    bgColor: "#000000",
    accent: "#C9A227",
    accentSoft: "rgba(201, 162, 39, 0.4)",
    glowColor: "rgba(201, 162, 39, 0.85)",
    progressColor: "#C9A227",
    highlightFrom: "#E8D48A",
    highlightVia: "#F5E8B8",
    highlightTo: "#C9A227",
    overlayClassName: "h-[140px] sm:h-[200px]",
    overlayBackground:
      "radial-gradient(ellipse 80% 100% at 50% 100%, rgba(201, 162, 39, 0.85) 0%, rgba(201, 162, 39, 0.4) 45%, transparent 100%)",
    imageClassName:
      "object-cover object-[center_18%] sm:object-contain sm:object-bottom sm:object-center",
    imageWrapClassName:
      "absolute inset-0 sm:inset-y-0 sm:left-4 sm:right-4 lg:left-8 xl:left-10 lg:right-auto lg:w-[48%] xl:w-[44%]",
    thumbClassName:
      "object-cover object-[center_12%] scale-[1.05] origin-center",
  },
  {
    id: "himanshi-singh",
    name: "Lt Col Himanshi Singh (Retd)",
    thumbName: "Himanshi Singh",
    imageSrc: "/images/himanshi-singh.avif",
    thumbSrc: "/images/himanshi-singh.avif",
    country: "India",
    flagSrc: "/images/flags/flag-of-india.webp",
    date: "9-10th JAN 2027",
    location: "New Delhi",
    description:
      "Army Veteran | National TV Personality | Leadership Keynote Speaker",
    highlight: "",
    bgColor: "#000000",
    accent: "#1E4FD8",
    accentSoft: "rgba(30, 79, 216, 0.4)",
    glowColor: "rgba(30, 79, 216, 0.85)",
    progressColor: "#1E4FD8",
    highlightFrom: "#5B82F0",
    highlightVia: "#8AA8F7",
    highlightTo: "#1E4FD8",
    overlayClassName: "h-[140px] sm:h-[200px]",
    overlayBackground:
      "radial-gradient(ellipse 80% 100% at 50% 100%, rgba(30, 79, 216, 0.85) 0%, rgba(30, 79, 216, 0.4) 45%, transparent 100%)",
    imageClassName:
      "object-cover object-[center_18%] sm:object-contain sm:object-bottom sm:object-center",
    imageWrapClassName:
      "absolute inset-0 sm:inset-y-0 sm:left-4 sm:right-4 lg:left-8 xl:left-10 lg:right-auto lg:w-[48%] xl:w-[44%]",
    thumbClassName:
      "object-cover object-[center_12%] scale-[1.08] origin-center",
  },
  {
    id: "chantelle-botha",
    name: "Chantelle Botha",
    imageSrc: "/images/chantelle-botha.avif",
    thumbSrc: "/images/chantelle-botha.avif",
    country: "South Africa",
    flagSrc: "/images/flags/flag-of-south-africa.png",
    date: "9-10th JAN 2027",
    location: "New Delhi",
    description: "The Choice Catalyst",
    highlight: "",
    bgColor: "#000000",
    accent: "#B87333",
    accentSoft: "rgba(184, 115, 51, 0.4)",
    glowColor: "rgba(184, 115, 51, 0.85)",
    progressColor: "#B87333",
    highlightFrom: "#E0A86E",
    highlightVia: "#F0C89A",
    highlightTo: "#B87333",
    overlayClassName: "h-[140px] sm:h-[200px]",
    overlayBackground:
      "radial-gradient(ellipse 80% 100% at 50% 100%, rgba(184, 115, 51, 0.85) 0%, rgba(184, 115, 51, 0.4) 45%, transparent 100%)",
    imageClassName:
      "object-contain object-bottom origin-bottom scale-[1.1] sm:scale-[1.12] lg:scale-[1.14] translate-y-1 sm:translate-y-2",
    imageWrapClassName:
      "absolute inset-0 sm:inset-y-0 sm:left-4 sm:right-4 lg:left-8 xl:left-10 lg:right-auto lg:w-[48%] xl:w-[44%]",
    thumbClassName:
      "object-cover object-[center_12%] scale-[1.08] origin-center",
  },
  {
    id: "aastha-tatia",
    name: "Aastha Tatia",
    imageSrc: "/images/aastha-tatia.webp",
    thumbSrc: "/images/aastha-tatia.webp",
    country: "India",
    flagSrc: "/images/flags/flag-of-india.webp",
    date: "9-10th JAN 2027",
    location: "New Delhi",
    description: "Founder, Authentic Leadership Circle | Leadership Happiness Coach",
    highlight: "",
    bgColor: "#000000",
    accent: "#C4785A",
    accentSoft: "rgba(196, 120, 90, 0.4)",
    glowColor: "rgba(196, 120, 90, 0.85)",
    progressColor: "#C4785A",
    highlightFrom: "#E8B39A",
    highlightVia: "#F2D0BE",
    highlightTo: "#C4785A",
    overlayClassName: "h-[140px] sm:h-[200px]",
    overlayBackground:
      "radial-gradient(ellipse 80% 100% at 50% 100%, rgba(196, 120, 90, 0.85) 0%, rgba(196, 120, 90, 0.4) 45%, transparent 100%)",
    imageClassName:
      "object-cover object-[center_18%] sm:object-contain sm:object-bottom sm:object-center",
    imageWrapClassName:
      "absolute inset-0 sm:inset-y-0 sm:left-4 sm:right-4 lg:left-8 xl:left-10 lg:right-auto lg:w-[48%] xl:w-[44%]",
    thumbClassName:
      "object-cover object-[center_12%] scale-[1.05] origin-center",
  },
  {
    id: "vijay-sheshadri",
    name: "Vijay Sheshadri",
    imageSrc: "/images/vijay-sheshadri.webp",
    thumbSrc: "/images/vijay-sheshadri.webp",
    country: "India",
    flagSrc: "/images/flags/flag-of-india.webp",
    date: "9-10th JAN 2027",
    location: "New Delhi",
    description: "Leadership Evangelist | Professional Speaker | Author",
    highlight: "",
    bgColor: "#000000",
    accent: "#2F5A8A",
    accentSoft: "rgba(47, 90, 138, 0.4)",
    glowColor: "rgba(47, 90, 138, 0.85)",
    progressColor: "#2F5A8A",
    highlightFrom: "#6F93C0",
    highlightVia: "#9BB4D4",
    highlightTo: "#2F5A8A",
    overlayClassName: "h-[140px] sm:h-[200px]",
    overlayBackground:
      "radial-gradient(ellipse 80% 100% at 50% 100%, rgba(27, 58, 95, 0.9) 0%, rgba(47, 90, 138, 0.4) 45%, transparent 100%)",
    imageClassName:
      "object-cover object-[center_18%] sm:object-contain sm:object-bottom sm:object-center",
    imageWrapClassName:
      "absolute inset-0 sm:inset-y-0 sm:left-4 sm:right-4 lg:left-8 xl:left-10 lg:right-auto lg:w-[48%] xl:w-[44%]",
    thumbClassName:
      "object-cover object-[center_12%] scale-[1.05] origin-center",
  },
  {
    id: "andrew-chow",
    name: "Andrew Chow CSP, MBA",
    thumbName: "Andrew Chow",
    imageSrc: "/images/andrew-chow.webp",
    thumbSrc: "/images/andrew-chow.webp",
    country: "Singapore",
    flagSrc: "/images/flags/flag-of-singapore.png",
    date: "9-10th JAN 2027",
    location: "New Delhi",
    description: "Founder and CEO, AP Academy Pte Ltd",
    highlight: "",
    bgColor: "#000000",
    accent: "#8B6B4A",
    accentSoft: "rgba(139, 107, 74, 0.4)",
    glowColor: "rgba(139, 107, 74, 0.85)",
    progressColor: "#8B6B4A",
    highlightFrom: "#C4A882",
    highlightVia: "#E0CDB0",
    highlightTo: "#8B6B4A",
    overlayClassName: "h-[140px] sm:h-[200px]",
    overlayBackground:
      "radial-gradient(ellipse 80% 100% at 50% 100%, rgba(139, 107, 74, 0.85) 0%, rgba(139, 107, 74, 0.4) 45%, transparent 100%)",
    imageClassName:
      "object-cover object-[center_18%] sm:object-contain sm:object-bottom sm:object-center",
    imageWrapClassName:
      "absolute inset-0 sm:inset-y-0 sm:left-4 sm:right-4 lg:left-8 xl:left-10 lg:right-auto lg:w-[48%] xl:w-[44%]",
    thumbClassName:
      "object-cover object-[center_12%] scale-[1.05] origin-center",
  },
  {
    id: "harriet-russell",
    name: "Harriet L. Russell, M.S.",
    thumbName: "Harriet Russell",
    imageSrc: "/images/harriet-russel.webp",
    thumbSrc: "/images/harriet-russel.webp",
    country: "United States",
    flagSrc: "/images/flags/flag-of-usa.svg",
    date: "9-10th JAN 2027",
    location: "New Delhi",
    description: "Cross Cultural Strategist",
    highlight: "",
    bgColor: "#000000",
    accent: "#5B7C9A",
    accentSoft: "rgba(91, 124, 154, 0.4)",
    glowColor: "rgba(91, 124, 154, 0.85)",
    progressColor: "#5B7C9A",
    highlightFrom: "#8FA9C2",
    highlightVia: "#B8C9D9",
    highlightTo: "#5B7C9A",
    overlayClassName: "h-[140px] sm:h-[200px]",
    overlayBackground:
      "radial-gradient(ellipse 80% 100% at 50% 100%, rgba(91, 124, 154, 0.85) 0%, rgba(91, 124, 154, 0.4) 45%, transparent 100%)",
    imageClassName:
      "object-cover object-[center_18%] sm:object-contain sm:object-bottom sm:object-center",
    imageWrapClassName:
      "absolute inset-0 sm:inset-y-0 sm:left-4 sm:right-4 lg:left-8 xl:left-10 lg:right-auto lg:w-[48%] xl:w-[44%]",
    thumbClassName:
      "object-cover object-[center_12%] scale-[1.05] origin-center",
  },
  {
    id: "john-v-jayakumar",
    name: "John V Jayakumar",
    imageSrc: "/images/john-v-jayakumar.webp",
    thumbSrc: "/images/john-v-jayakumar.webp",
    country: "India",
    flagSrc: "/images/flags/flag-of-india.webp",
    date: "9-10th JAN 2027",
    location: "New Delhi",
    description: "AI Strategist | Keynote Speaker | Author of Four Books on AI",
    highlight: "",
    bgColor: "#000000",
    accent: "#3B6FA0",
    accentSoft: "rgba(59, 111, 160, 0.4)",
    glowColor: "rgba(59, 111, 160, 0.85)",
    progressColor: "#3B6FA0",
    highlightFrom: "#6F9AC4",
    highlightVia: "#A0BFD9",
    highlightTo: "#3B6FA0",
    overlayClassName: "h-[140px] sm:h-[200px]",
    overlayBackground:
      "radial-gradient(ellipse 80% 100% at 50% 100%, rgba(59, 111, 160, 0.85) 0%, rgba(59, 111, 160, 0.4) 45%, transparent 100%)",
    imageClassName:
      "object-cover object-[center_18%] sm:object-contain sm:object-bottom sm:object-center",
    imageWrapClassName:
      "absolute inset-0 sm:inset-y-0 sm:left-4 sm:right-4 lg:left-8 xl:left-10 lg:right-auto lg:w-[48%] xl:w-[44%]",
    thumbClassName:
      "object-cover object-[center_12%] scale-[1.05] origin-center",
  },
  {
    id: "ridha-al-ayad",
    name: "Ridha Al Ayad",
    imageSrc: "/images/ridha.webp",
    thumbSrc: "/images/ridha.webp",
    country: "Sri Lanka",
    flagSrc: "/images/flags/flag-of-sri-lanka.svg",
    date: "9-10th JAN 2027",
    location: "New Delhi",
    description: "Leadership & Legacy Speaker | The VOICE of Purpose & Legacy",
    highlight: "",
    bgColor: "#000000",
    accent: "#C9A227",
    accentSoft: "rgba(201, 162, 39, 0.4)",
    glowColor: "rgba(201, 162, 39, 0.85)",
    progressColor: "#C9A227",
    highlightFrom: "#E0C56A",
    highlightVia: "#F0DC9A",
    highlightTo: "#C9A227",
    overlayClassName: "h-[140px] sm:h-[200px]",
    overlayBackground:
      "radial-gradient(ellipse 80% 100% at 50% 100%, rgba(201, 162, 39, 0.85) 0%, rgba(201, 162, 39, 0.4) 45%, transparent 100%)",
    imageClassName:
      "object-contain object-bottom origin-bottom scale-[1.08] sm:scale-[1.12] lg:scale-[1.14] translate-y-1 sm:translate-y-2",
    imageWrapClassName:
      "absolute inset-0 sm:inset-y-0 sm:left-4 sm:right-4 lg:left-8 xl:left-10 lg:right-auto lg:w-[48%] xl:w-[44%]",
    thumbClassName:
      "object-cover object-[center_12%] scale-[1.05] origin-center",
  },
  {
    id: "shridhar-sampath",
    name: "Shridhar Sampath",
    imageSrc: "/images/shridhar.webp",
    thumbSrc: "/images/shridhar.webp",
    country: "United Arab Emirates",
    flagSrc: "/images/flags/flag-of-uae.svg",
    date: "9-10th JAN 2027",
    location: "New Delhi",
    description: "The Motivaluator",
    highlight: "",
    bgColor: "#000000",
    accent: "#8B3A4A",
    accentSoft: "rgba(139, 58, 74, 0.4)",
    glowColor: "rgba(139, 58, 74, 0.85)",
    progressColor: "#8B3A4A",
    highlightFrom: "#C47A88",
    highlightVia: "#D9A8B2",
    highlightTo: "#8B3A4A",
    overlayClassName: "h-[140px] sm:h-[200px]",
    overlayBackground:
      "radial-gradient(ellipse 80% 100% at 50% 100%, rgba(139, 58, 74, 0.85) 0%, rgba(139, 58, 74, 0.4) 45%, transparent 100%)",
    imageClassName:
      "object-cover object-[center_18%] sm:object-contain sm:object-bottom sm:object-center",
    imageWrapClassName:
      "absolute inset-0 sm:inset-y-0 sm:left-4 sm:right-4 lg:left-8 xl:left-10 lg:right-auto lg:w-[48%] xl:w-[44%]",
    thumbClassName:
      "object-cover object-[center_12%] scale-[1.05] origin-center",
  },
];

function SpeakerThumb({
  src,
  alt,
  label,
  accent,
  active,
  progress,
  onClick,
  imageClassName,
}: {
  src: string;
  alt: string;
  label?: string;
  accent: string;
  active: boolean;
  progress: number;
  onClick: () => void;
  imageClassName?: string;
}) {
  const size = 100;
  const stroke = 2;
  const gap = 1.25;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - (active ? progress : 0));
  const photoInset = `${((stroke + gap) / size) * 100}%`;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Show ${alt}`}
      aria-current={active}
      className="group flex w-[4.75rem] shrink-0 flex-col items-center gap-1 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 transition-transform hover:scale-[1.03] sm:w-[5.25rem] md:w-[5.75rem] lg:w-[6.25rem] xl:w-[6.75rem]"
    >
      <span className="relative mx-auto aspect-square w-[3.5rem] sm:w-[4rem] md:w-[4.5rem] lg:w-[5.25rem] xl:w-[5.75rem]">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="absolute inset-0 h-full w-full -rotate-90"
          aria-hidden
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={active ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.14)"}
            strokeWidth={stroke}
          />
          {active && (
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={accent}
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
            />
          )}
        </svg>
        <span
          className="absolute overflow-hidden rounded-full bg-[#1a1a1a]"
          style={{ inset: photoInset }}
        >
          <Image
            src={src}
            alt=""
            fill
            sizes="(max-width: 640px) 56px, (max-width: 1024px) 72px, 92px"
            loading="eager"
            unoptimized
            className={imageClassName || "object-cover object-[center_12%]"}
          />
        </span>
      </span>
      <span
        className={`w-full text-center text-[8px] sm:text-[9px] md:text-[10px] lg:text-[11px] font-semibold leading-tight tracking-wide uppercase ${
          active ? "text-white" : "text-white/55 group-hover:text-white/80"
        }`}
      >
        {label ?? alt}
      </span>
    </button>
  );
}

export default function NewSpeaker() {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const progressRef = useRef(0);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const thumbDrag = useRef<{
    pointerId: number;
    startX: number;
    startScroll: number;
    moved: boolean;
  } | null>(null);
  const skipThumbClick = useRef(false);

  const speaker = SPEAKERS[index];
  const carouselPaused = paused;

  const goTo = useCallback((i: number) => {
    if (skipThumbClick.current) {
      skipThumbClick.current = false;
      return;
    }
    setIndex(i);
    progressRef.current = 0;
    setProgress(0);
  }, []);

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % SPEAKERS.length);
    progressRef.current = 0;
    setProgress(0);
  }, []);

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + SPEAKERS.length) % SPEAKERS.length);
    progressRef.current = 0;
    setProgress(0);
  }, []);

  const onThumbsPointerDown = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const el = thumbsRef.current;
    if (!el) return;

    const drag = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startScroll: el.scrollLeft,
      moved: false,
    };
    thumbDrag.current = drag;

    const onMove = (ev: PointerEvent) => {
      if (ev.pointerId !== drag.pointerId) return;
      const dx = ev.clientX - drag.startX;
      if (Math.abs(dx) > 8) drag.moved = true;
      if (!drag.moved) return;
      el.scrollLeft = drag.startScroll - dx;
    };

    const onUp = (ev: PointerEvent) => {
      if (ev.pointerId !== drag.pointerId) return;
      if (drag.moved) {
        skipThumbClick.current = true;
        window.setTimeout(() => {
          skipThumbClick.current = false;
        }, 350);
      }
      thumbDrag.current = null;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  }, []);

  useEffect(() => {
    const container = thumbsRef.current;
    const active = container?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!container || !active) return;

    const left =
      active.offsetLeft - container.clientWidth / 2 + active.clientWidth / 2;
    container.scrollTo({
      left: Math.max(0, left),
      behavior: "smooth",
    });
  }, [index]);

  useEffect(() => {
    if (carouselPaused || SPEAKERS.length < 2) return;

    let frame = 0;
    const startedAt = performance.now() - progressRef.current * SLIDE_MS;

    const tick = (now: number) => {
      const next = Math.min(1, (now - startedAt) / SLIDE_MS);
      progressRef.current = next;
      setProgress(next);
      if (next >= 1) {
        goNext();
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [index, carouselPaused, goNext]);

  return (
    <section id="speakers" className="w-full bg-black-primary text-white pt-12 md:pt-16 px-4 md:px-6">
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-6 md:mb-10">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="heading-1 uppercase">SPEAKERS AT PSS 2027</h2>
          </div>
        </div>

        {SPEAKERS.length > 1 && (
          <div className="group/thumbs mb-4 md:mb-6 flex w-full items-center gap-2 lg:gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous speaker"
              className="hidden md:flex shrink-0 h-9 w-9 lg:h-10 lg:w-10 rounded-full border border-white bg-white text-black items-center justify-center transition-all duration-300 hover:bg-white hover:brightness-95 active:scale-95 opacity-0 pointer-events-none group-hover/thumbs:opacity-100 group-hover/thumbs:pointer-events-auto group-focus-within/thumbs:opacity-100 group-focus-within/thumbs:pointer-events-auto"
            >
              <IconChevronLeft className="h-5 w-5 lg:h-6 lg:w-6" />
            </button>
            <div
              ref={thumbsRef}
              onPointerDown={onThumbsPointerDown}
              className="no-scrollbar flex min-w-0 flex-1 cursor-grab items-start justify-start gap-x-1.5 sm:gap-x-2 md:gap-x-2 lg:gap-x-2.5 xl:gap-x-3 overflow-x-auto py-1 active:cursor-grabbing touch-pan-x select-none"
            >
              {SPEAKERS.map((s, i) => (
                <SpeakerThumb
                  key={s.id}
                  src={s.thumbSrc}
                  alt={s.name}
                  label={s.thumbName ?? s.name}
                  accent={SPEAKERS[index].progressColor ?? SPEAKERS[index].accent}
                  active={i === index}
                  progress={progress}
                  onClick={() => goTo(i)}
                  imageClassName={s.thumbClassName}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next speaker"
              className="hidden md:flex shrink-0 h-9 w-9 lg:h-10 lg:w-10 rounded-full border border-white bg-white text-black items-center justify-center transition-all duration-300 hover:bg-white hover:brightness-95 active:scale-95 opacity-0 pointer-events-none group-hover/thumbs:opacity-100 group-hover/thumbs:pointer-events-auto group-focus-within/thumbs:opacity-100 group-focus-within/thumbs:pointer-events-auto"
            >
              <IconChevronRight className="h-5 w-5 lg:h-6 lg:w-6" />
            </button>
          </div>
        )}

        <div
          className="relative w-full rounded-[24px] overflow-hidden min-h-[460px] sm:min-h-[440px] md:min-h-[600px] flex flex-col justify-between touch-pan-y select-none"
          style={{ backgroundColor: speaker.bgColor }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={(e) => {
            const t = e.touches[0];
            swipeStart.current = { x: t.clientX, y: t.clientY };
            setPaused(true);
          }}
          onTouchEnd={(e) => {
            const start = swipeStart.current;
            swipeStart.current = null;
            setPaused(false);
            if (!start) return;
            const t = e.changedTouches[0];
            const dx = t.clientX - start.x;
            const dy = t.clientY - start.y;
            if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.15) return;
            if (dx < 0) goNext();
            else goPrev();
          }}
          onTouchCancel={() => {
            swipeStart.current = null;
            setPaused(false);
          }}
        >
          {SPEAKERS.map((s, i) => (
            <div
              key={s.id}
              aria-hidden={i !== index}
              className={`absolute inset-0 z-0 transition-opacity duration-500 ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
            >
              <div className={s.imageWrapClassName || "absolute inset-0"}>
                <Image
                  src={s.imageSrc}
                  alt={i === index ? s.name : ""}
                  fill
                  priority={i === 0}
                  unoptimized
                  className={s.imageClassName}
                />
              </div>
              <div
                className={`absolute bottom-0 left-0 right-0 z-10 pointer-events-none ${
                  s.overlayClassName ?? "h-[140px] sm:h-[200px]"
                }`}
                style={{
                  background:
                    s.overlayBackground ??
                    `radial-gradient(ellipse 80% 100% at 50% 100%, ${s.glowColor} 0%, ${s.accentSoft} 45%, transparent 100%)`,
                }}
              />
              {s.mobileOverlayBackground && (
                <div
                  className={`absolute bottom-0 left-0 right-0 z-10 pointer-events-none ${
                    s.mobileOverlayClassName ?? "h-[160px] sm:hidden"
                  }`}
                  style={{ background: s.mobileOverlayBackground }}
                />
              )}
            </div>
          ))}

          <div className="sm:hidden absolute top-4 right-4 z-30 inline-flex items-center overflow-hidden rounded-[2px] bg-white">
            <Image
              src={speaker.flagSrc}
              alt={speaker.country}
              width={40}
              height={28}
              unoptimized
              className="object-cover"
            />
          </div>

          <div className="absolute inset-0 z-20 flex flex-col justify-end lg:justify-center items-center lg:items-end p-5 pb-7 sm:p-8 md:p-10 lg:p-12 xl:p-16 pointer-events-none">
            <div className="pointer-events-auto select-text w-full max-w-[min(100%,22rem)] sm:max-w-md lg:max-w-md xl:max-w-xl flex flex-col items-center text-center lg:mr-4 xl:mr-8">
              <div className="hidden sm:inline-flex mb-3 md:mb-4 items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-black font-semibold text-xs sm:text-sm tracking-wide shadow-md">
                <Image
                  src={speaker.flagSrc}
                  alt={speaker.country}
                  width={30}
                  height={25}
                  className="object-cover rounded-[2px]"
                />
                <span>{speaker.country}</span>
              </div>

              <h2 className="text-lg xs:text-xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold uppercase tracking-tight text-white drop-shadow-md leading-tight text-balance sm:whitespace-nowrap">
                {speaker.name}
              </h2>

              {(!!speaker.description || (!!speaker.highlight && !speaker.highlightSeparate)) && (
              <p className="mt-2 md:mt-3 text-[11px] sm:text-xs lg:text-sm xl:text-base font-semibold tracking-wide sm:tracking-[0.18em] text-neutral-100 uppercase drop-shadow-sm leading-snug">
                {speaker.description}
                {!speaker.highlightSeparate && !!speaker.highlight && (
                  <>
                    {" "}
                    <span
                      className="font-bold text-transparent bg-clip-text"
                      style={{
                        backgroundImage: `linear-gradient(to right, ${speaker.highlightFrom}, ${speaker.highlightVia}, ${speaker.highlightTo})`,
                      }}
                    >
                      {speaker.highlight}
                    </span>
                  </>
                )}
              </p>
              )}
              {speaker.highlightSeparate && !!speaker.highlight && (
                <p
                  className="mt-1.5 sm:mt-2 text-[11px] sm:text-xs lg:text-sm xl:text-base font-bold tracking-wide sm:tracking-[0.12em] leading-snug text-transparent bg-clip-text"
                  style={{
                    backgroundImage: `linear-gradient(to right, ${speaker.highlightFrom}, ${speaker.highlightVia}, ${speaker.highlightTo})`,
                  }}
                >
                  {speaker.highlight}
                </p>
              )}

              <div className="mt-3 sm:mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-[11px] sm:text-sm md:text-base font-medium text-white/90">
                <div
                  className="flex items-center gap-1.5 sm:gap-2 bg-black/30 backdrop-blur-sm px-2.5 sm:px-3 py-1.5 rounded-full border"
                  style={{ borderColor: `${speaker.accent}55` }}
                >
                  <IconCalendar
                    className="w-4 h-4 sm:w-5 sm:h-5 shrink-0"
                    style={{ color: speaker.accent }}
                  />
                  <span>{speaker.date}</span>
                </div>
                <div
                  className="flex items-center gap-1.5 sm:gap-2 bg-black/30 backdrop-blur-sm px-2.5 sm:px-3 py-1.5 rounded-full border"
                  style={{ borderColor: `${speaker.accent}55` }}
                >
                  <IconMapPin
                    className="w-4 h-4 sm:w-5 sm:h-5 shrink-0"
                    style={{ color: speaker.accent }}
                  />
                  <span>{speaker.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
