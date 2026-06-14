"use client";

import { useState, useEffect, useRef } from "react";
// import { motion, AnimatePresence } from "framer-motion";
import { IconCheck, IconDeviceMobile, IconArrowLeft } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import WebLayout from "../components/common/WebLayout";
import { Path } from "../lib/path";

// SVG Logos for browsers for premium visual styling
const SafariLogo = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" fill="#1C9CEA"/>
    <path d="M12 20.5C16.6944 20.5 20.5 16.6944 20.5 12C20.5 7.30558 16.6944 3.5 12 3.5C7.30558 3.5 3.5 7.30558 3.5 12C3.5 16.6944 7.30558 20.5 12 20.5Z" fill="white"/>
    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22ZM15.5 8.5L13.5 13.5L8.5 15.5L10.5 10.5L15.5 8.5Z" fill="url(#safari-grad)"/>
    <defs>
      <linearGradient id="safari-grad" x1="8.5" y1="8.5" x2="15.5" y2="15.5" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FF4B4B"/>
        <stop offset="1" stopColor="#007CBA"/>
      </linearGradient>
    </defs>
  </svg>
);

const ChromeLogo = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22ZM12 16.5C14.4853 16.5 16.5 14.4853 16.5 12C16.5 9.51472 14.4853 7.5 12 7.5C9.51472 7.5 7.5 9.51472 7.5 12C7.5 14.4853 9.51472 16.5 12 16.5Z" fill="#1A73E8"/>
    <path d="M12 7.5C9.51472 7.5 7.5 9.51472 7.5 12C7.5 12.39 7.55 12.77 7.64 13.13L3.15 10.54C3.89 5.72 8.51 2 12 2C13.93 2 15.71 2.57 17.22 3.55L14.24 8.7C13.59 7.96 12.85 7.5 12 7.5Z" fill="#EA4335"/>
    <path d="M16.5 12C16.5 14.4853 14.4853 16.5 12 16.5C11.53 16.5 11.08 16.43 10.65 16.29L7.54 21.68C8.88 21.89 10.42 22 12 22C17.52 22 22 17.52 22 12C22 9.68 21.21 7.54 19.89 5.83L15.35 13.7C16.08 13.3 16.5 12.7 16.5 12Z" fill="#FBBC05"/>
    <path d="M7.5 12C7.5 9.51472 9.51472 7.5 12 7.5C12.36 7.5 12.71 7.54 13.05 7.62L8.52 15.47C8.16 15.26 7.85 14.99 7.6 14.65L3.13 14.54C2.41 13.78 2 12.93 2 12C2 6.48 6.48 2 12 2L15.35 7.8C13.25 9.8 9.5 10.8 7.5 12Z" fill="#34A853"/>
  </svg>
);

export default function DownloadPage() {
  const [activeTab, setActiveTab] = useState<"safari" | "chrome">("safari");
  const [activeStep, setActiveStep] = useState(0);
  const [currentUrl, setCurrentUrl] = useState("https://pss2027.com/download");
  const stepsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCurrentUrl(window.location.href);
    }
  }, []);

  // Reset active step when changing tabs
  useEffect(() => {
    setActiveStep(0);
  }, [activeTab]);

  const safariSteps = [
    {
      title: "Tap the More button",
      desc: "Tap the More (•••) button in the bottom-right corner of your Safari browser.",
      image: "/images/download/safari-step-1.avif",
      highlight: "More (•••) button",
    },
    {
      title: "Tap Share",
      desc: "Scroll down or look at the menu options, then tap Share.",
      image: "/images/download/safari-step-2.avif",
      highlight: "Share",
    },
    {
      title: "Tap View More",
      desc: "From the share sheet options, tap View More (if not visible directly).",
      image: "/images/download/safari-step-3.avif",
      highlight: "View More",
    },
    {
      title: "Select Add to Home Screen",
      desc: "Scroll down the list and tap Add to Home Screen.",
      image: "/images/download/safari-step-4.avif",
      highlight: "Add to Home Screen",
    },
    {
      title: "Confirm and Add",
      desc: "Tap Add in the top-right corner to finish the installation. The app will appear on your Home Screen.",
      image: "custom-success",
      highlight: "Add",
    },
  ];

  const chromeSteps = [
    {
      title: "Tap the Share Icon",
      desc: "Tap the Share icon in the top-right corner of your Chrome browser address bar.",
      image: "/images/download/chrome-step-1.avif",
      highlight: "Share icon",
    },
    {
      title: "Tap View More",
      desc: "Look down the options list and select View More.",
      image: "/images/download/chrome-step-2.avif",
      highlight: "View More",
    },
    {
      title: "Select Add to Home Screen",
      desc: "Scroll through the options and tap Add to Home Screen.",
      image: "/images/download/chrome-step-3.avif",
      highlight: "Add to Home Screen",
    },
    {
      title: "Confirm and Add",
      desc: "Tap Add to finish the installation. The PSS 2027 icon will be created on your home screen.",
      image: "custom-success",
      highlight: "Add",
    },
  ];

  const currentSteps = activeTab === "safari" ? safariSteps : chromeSteps;

  const handleStepClick = (index: number) => {
    setActiveStep(index);
  };

  return (
    <WebLayout footer={true} header={true}>
      <section className="relative z-10 flex min-h-screen w-full flex-col items-center bg-white px-4 pt-36 pb-20 overflow-hidden">
        {/* Modern decorative grid background pattern */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

        {/* Floating background gradient glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -z-10 w-[500px] h-[500px] rounded-full bg-[#007CBA]/5 blur-[80px]" />

        <div className="max-w-6xl w-full flex flex-col items-center">
          {/* Header Title */}
          <div className="text-center max-w-2xl mb-10">
            <Link 
              href={Path.home}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-black/50 hover:text-[#007CBA] transition-colors mb-4 group"
            >
              <IconArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>
            
            <h1 className="text-3xl md:text-5xl font-unbounded font-semibold text-black tracking-tight mb-4 leading-tight">
              Install PSS 2027 <br className="hidden sm:inline" />
              on Your <span className="text-[var(--blue-primary)]">Device</span>
            </h1>
            
            <p className="text-black/60 text-base md:text-lg font-normal leading-relaxed max-w-xl mx-auto">
              Follow this quick, elder-friendly guide to add PSS 2027 to your Home Screen for easy, one-tap access anytime.
            </p>
          </div>

          {/* Browser Selector Tabs at Center */}
          <div className="flex justify-center mb-10 w-full">
            <div className="bg-black/5 p-1.5 rounded-2xl flex items-center relative gap-1 border border-black/5 shadow-inner">
              <button
                onClick={() => setActiveTab("safari")}
                className={`flex items-center gap-3.5 px-6 py-3 rounded-xl text-sm font-semibold transition-all relative z-10 ${
                  activeTab === "safari"
                    ? "text-[#007CBA] bg-white shadow-md font-bold"
                    : "text-black/60 hover:text-black hover:bg-black/5 font-semibold"
                }`}
              >
                <SafariLogo />
                <span>Safari Browser</span>
              </button>

              <button
                onClick={() => setActiveTab("chrome")}
                className={`flex items-center gap-3.5 px-6 py-3 rounded-xl text-sm font-semibold transition-all relative z-10 ${
                  activeTab === "chrome"
                    ? "text-[#007CBA] bg-white shadow-md font-bold"
                    : "text-black/60 hover:text-black hover:bg-black/5 font-semibold"
                }`}
              >
                <ChromeLogo />
                <span>Chrome Browser</span>
              </button>
            </div>
          </div>

          {/* Desktop & Tablet Layout (Responsive Dual Panel) */}
          <div className="hidden md:grid grid-cols-12 gap-8 w-full items-start">
            
            {/* Left Panel: Stepper */}
            <div className="col-span-7 flex flex-col gap-4" ref={stepsContainerRef}>
              <div className="bg-white rounded-3xl p-6 border border-black/5 shadow-[0_10px_30px_rgba(0,0,0,0.02)]">
                <h2 className="text-sm font-unbounded font-bold text-black/40 uppercase tracking-widest mb-6">
                  {activeTab === "safari" ? "Safari Steps Guide" : "Chrome Steps Guide"}
                </h2>

                <div className="flex flex-col gap-4">
                  {currentSteps.map((step, idx) => {
                    const isStepActive = activeStep === idx;
                    return (
                      <div
                        key={idx}
                        onClick={() => handleStepClick(idx)}
                        className={`flex items-start gap-4 p-5 rounded-2xl border transition-all cursor-pointer select-none group ${
                          isStepActive
                            ? "bg-[#007CBA]/5 border-[#007CBA]/20 shadow-xs"
                            : "bg-transparent border-transparent hover:bg-black/2 hover:border-black/5"
                        }`}
                      >
                        {/* Step Number Badge */}
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-base font-bold font-unbounded transition-all ${
                            isStepActive
                              ? "bg-[#007CBA] text-white shadow-md shadow-[#007CBA]/20 scale-105"
                              : "bg-black/5 text-black/40 group-hover:bg-black/10 group-hover:text-black/60"
                          }`}
                        >
                          {idx + 1}
                        </div>

                        {/* Step Content */}
                        <div className="flex flex-col gap-1">
                          <h3
                            className={`text-lg font-semibold transition-colors ${
                              isStepActive ? "text-[#007CBA]" : "text-black/80 group-hover:text-black"
                            }`}
                          >
                            {step.title}
                          </h3>
                          <p className={`text-sm leading-relaxed transition-colors ${
                            isStepActive ? "text-black/80" : "text-black/50 group-hover:text-black/70"
                          }`}>
                            {/* Highlight specific words to make it easier for elders */}
                            {step.desc.split(step.highlight).map((part, i, arr) => (
                              <span key={i}>
                                {part}
                                {i < arr.length - 1 && (
                                  <strong className="text-black font-semibold bg-amber-100 px-1 py-0.5 rounded-sm">
                                    {step.highlight}
                                  </strong>
                                )}
                              </span>
                            ))}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* QR Code Sidebar Info for Desktop Users */}
              <div className="bg-gradient-to-br from-[#0A2947] to-[#007CBA] text-white rounded-3xl p-6 border border-[#007CBA]/20 shadow-lg flex items-center gap-6">
                <div className="bg-white p-3 rounded-2xl shrink-0 shadow-md">
                  {/* QR code service dynamically pointing to this page URL */}
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=130x130&data=${encodeURIComponent(currentUrl)}&color=0A2947&bgcolor=FFFFFF`}
                    alt="Scan with mobile"
                    width={130}
                    height={130}
                    className="w-[110px] h-[110px] object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-unbounded font-semibold text-base mb-1.5 flex items-center gap-2 text-white">
                    <IconDeviceMobile className="animate-bounce" size={20} />
                    Open on your Mobile Device
                  </h3>
                  <p className="text-white/80 text-xs font-sans leading-relaxed">
                    Scan this QR code with your iPhone or iPad camera to open this guide directly on your mobile device for easier reference.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Panel: Phone Mockup Frame */}
            <div className="col-span-5 flex justify-center sticky top-28">
              <div className="relative w-[290px] h-[580px] bg-[#0A0B11] rounded-[48px] p-3 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)] border-4 border-black/80 flex items-center justify-center">
                {/* Phone Speaker Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-32 bg-black rounded-b-2xl z-20 flex items-center justify-center gap-1.5">
                  <div className="w-10 h-1 bg-white/10 rounded-full"></div>
                  <div className="w-1.5 h-1.5 bg-blue-900/40 rounded-full"></div>
                </div>

                {/* Inner Screen Canvas */}
                <div className="relative w-full h-full rounded-[38px] bg-neutral-900 overflow-hidden border border-neutral-800 flex flex-col justify-center items-center shadow-inner">
                  
                  {/* Step Image Canvas */}
                  <div className="absolute inset-0 w-full h-full flex flex-col">
                    {currentSteps[activeStep].image === "custom-success" ? (
                      /* Simulated Success Home Screen */
                      <div className="relative w-full h-full bg-slate-900 overflow-hidden flex flex-col justify-between p-5 pb-8 select-none">
                        {/* Simulated status bar */}
                        <div className="flex justify-between items-center text-[10px] text-white/80 font-semibold px-2 pt-4">
                          <span>9:41</span>
                          <div className="flex items-center gap-1">
                            <span className="w-4 h-2 bg-white/80 rounded-xs"></span>
                          </div>
                        </div>

                        {/* App Grid */}
                        <div className="grid grid-cols-4 gap-4 mt-8 px-2">
                          <div className="flex flex-col items-center gap-1 opacity-50">
                            <div className="w-11 h-11 rounded-xl bg-sky-500 flex items-center justify-center text-white text-base">✉</div>
                            <span className="text-[9px] text-white/80 truncate w-full text-center">Mail</span>
                          </div>
                          <div className="flex flex-col items-center gap-1 opacity-50">
                            <div className="w-11 h-11 rounded-xl bg-[#34A853] flex items-center justify-center text-white text-base">💬</div>
                            <span className="text-[9px] text-white/80 truncate w-full text-center">Chat</span>
                          </div>
                          <div className="flex flex-col items-center gap-1 opacity-50">
                            <div className="w-11 h-11 rounded-xl bg-orange-500 flex items-center justify-center text-white text-base">📞</div>
                            <span className="text-[9px] text-white/80 truncate w-full text-center">Phone</span>
                          </div>

                          {/* PSS 2027 App Icon - Highlighted with Glow Success Badge */}
                          <div className="flex flex-col items-center gap-1 relative z-10">
                            <div className="w-11 h-11 rounded-xl bg-white p-1 shadow-lg border-2 border-[#007CBA] relative overflow-visible flex items-center justify-center">
                              <Image
                                src="/images/logo.png"
                                alt="PSS 2027"
                                width={40}
                                height={22}
                                className="w-full h-auto object-contain"
                                unoptimized
                              />
                              {/* Glow Success Badge */}
                              <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-5 w-5 bg-emerald-500 items-center justify-center text-[10px] text-white font-bold shadow-md">✓</span>
                              </span>
                            </div>
                            <span className="text-[9px] text-white font-semibold text-center truncate w-full">PSS 2027</span>
                          </div>
                        </div>

                        {/* Success Celebration Overlay */}
                        <div className="flex flex-col items-center text-center mt-4 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 mx-1 shadow-xl">
                          <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white mb-2 shadow-lg shadow-emerald-500/20">
                            <IconCheck size={20} className="stroke-[3]" />
                          </div>
                          <h4 className="text-white font-bold text-xs">Installed Successfully!</h4>
                          <p className="text-white/80 text-[10px] mt-1 leading-normal font-sans">
                            PSS 2027 has been added to your Home Screen. You can now open it instantly anytime!
                          </p>
                        </div>

                        {/* Simulated Dock */}
                        <div className="bg-white/15 backdrop-blur-lg rounded-2xl p-2.5 flex justify-around items-center border border-white/10 mx-1 shadow-lg mt-auto">
                          <div className="w-9 h-9 rounded-lg bg-indigo-500 opacity-55"></div>
                          <div className="w-9 h-9 rounded-lg bg-teal-500 opacity-55"></div>
                          <div className="w-9 h-9 rounded-lg bg-orange-400 opacity-55"></div>
                          <div className="w-9 h-9 rounded-lg bg-blue-500 opacity-55"></div>
                        </div>
                      </div>
                    ) : (
                      /* Standard Device Screenshot */
                      <div className="relative w-full h-full">
                        <Image
                          src={currentSteps[activeStep].image}
                          alt={currentSteps[activeStep].title}
                          fill
                          className="object-cover object-top"
                          sizes="290px"
                          priority
                          unoptimized
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile View (Single-column layout with screenshots stacked inline) */}
          <div className="md:hidden flex flex-col gap-6 w-full px-2">
            
            {/* Help Prompt for Elders */}
            <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200/50 flex items-center gap-3.5 mb-2">
              <div className="bg-amber-100 p-2.5 rounded-full shrink-0 text-amber-700">
                <IconDeviceMobile size={22} />
              </div>
              <p className="text-amber-900 text-xs font-semibold leading-relaxed">
                Follow these simple steps step-by-step. The screenshots show exactly where you need to tap.
              </p>
            </div>

            {/* List of Steps with Inline Mockups */}
            <div className="flex flex-col gap-8">
              {currentSteps.map((step, idx) => (
                <div key={idx} className="flex flex-col gap-4 bg-white rounded-3xl p-5 border border-black/5 shadow-xs">
                  {/* Step Info Row */}
                  <div className="flex items-start gap-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#007CBA] text-white text-sm font-bold font-unbounded shadow-sm">
                      {idx + 1}
                    </div>
                    <div className="flex flex-col gap-1 pt-0.5">
                      <h3 className="text-base font-bold text-black">
                        {step.title}
                      </h3>
                      <p className="text-xs text-black/70 leading-relaxed font-medium">
                        {step.desc.split(step.highlight).map((part, i, arr) => (
                          <span key={i}>
                            {part}
                            {i < arr.length - 1 && (
                              <strong className="text-black font-bold bg-amber-100 px-1 py-0.5 rounded-xs">
                                {step.highlight}
                              </strong>
                            )}
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>

                  {/* Inline Smartphone Screenshot Visual */}
                  <div className="flex justify-center mt-2">
                    <div className="relative w-[240px] h-[480px] bg-[#0A0B11] rounded-[38px] p-2.5 shadow-md border-3 border-black/80 flex items-center justify-center overflow-hidden">
                      {/* Notch */}
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-5 w-24 bg-black rounded-b-xl z-20"></div>

                      <div className="relative w-full h-full rounded-[28px] bg-neutral-900 overflow-hidden border border-neutral-800 flex flex-col justify-center items-center">
                        {step.image === "custom-success" ? (
                          /* Simulated Mobile Success Home Screen */
                          <div className="relative w-full h-full bg-slate-900 overflow-hidden flex flex-col justify-between p-4 pb-6 select-none">
                            <div className="flex justify-between items-center text-[9px] text-white/80 font-semibold px-2 pt-2">
                              <span>9:41</span>
                              <span className="w-3.5 h-1.5 bg-white/80 rounded-xs"></span>
                            </div>

                            <div className="grid grid-cols-4 gap-3 mt-4 px-1">
                              <div className="flex flex-col items-center gap-1 opacity-50">
                                <div className="w-9 h-9 rounded-lg bg-sky-500 flex items-center justify-center text-white text-xs">✉</div>
                                <span className="text-[8px] text-white/80 truncate w-full text-center">Mail</span>
                              </div>
                              <div className="flex flex-col items-center gap-1 opacity-50">
                                <div className="w-9 h-9 rounded-lg bg-[#34A853] flex items-center justify-center text-white text-xs">💬</div>
                                <span className="text-[8px] text-white/80 truncate w-full text-center">Chat</span>
                              </div>
                              <div className="flex flex-col items-center gap-1 opacity-50">
                                <div className="w-9 h-9 rounded-lg bg-orange-500 flex items-center justify-center text-white text-xs">📞</div>
                                <span className="text-[8px] text-white/80 truncate w-full text-center">Phone</span>
                              </div>

                              <div className="flex flex-col items-center gap-1 relative z-10">
                                <div className="w-9 h-9 rounded-lg bg-white p-0.5 shadow border border-[#007CBA] relative flex items-center justify-center">
                                  <Image
                                    src="/images/logo.png"
                                    alt="PSS 2027"
                                    width={32}
                                    height={18}
                                    className="w-full h-auto object-contain"
                                    unoptimized
                                  />
                                  <span className="absolute -top-1 -right-1 flex h-4 w-4">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 items-center justify-center text-[8px] text-white font-bold">✓</span>
                                  </span>
                                </div>
                                <span className="text-[8px] text-white font-semibold text-center truncate w-full">PSS 2027</span>
                              </div>
                            </div>

                            {/* Success box */}
                            <div className="flex flex-col items-center text-center mt-3 bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10 mx-1 shadow-lg">
                              <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white mb-1">
                                <IconCheck size={16} className="stroke-[3]" />
                              </div>
                              <h4 className="text-white font-bold text-[11px]">Installed!</h4>
                              <p className="text-white/85 text-[9px] mt-0.5 leading-snug font-sans">
                                The app is now on your Home Screen. Enjoy fast offline access!
                              </p>
                            </div>

                            <div className="bg-white/15 backdrop-blur-lg rounded-xl p-2 flex justify-around items-center border border-white/10 mx-1 mt-auto">
                              <div className="w-8 h-8 rounded-md bg-indigo-500 opacity-55"></div>
                              <div className="w-8 h-8 rounded-md bg-teal-500 opacity-55"></div>
                              <div className="w-8 h-8 rounded-md bg-orange-400 opacity-55"></div>
                              <div className="w-8 h-8 rounded-md bg-blue-500 opacity-55"></div>
                            </div>
                          </div>
                        ) : (
                          <div className="relative w-full h-full">
                            <Image
                              src={step.image}
                              alt={step.title}
                              fill
                              className="object-cover object-top"
                              sizes="240px"
                              priority
                              unoptimized
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </section>
    </WebLayout>
  );
}
