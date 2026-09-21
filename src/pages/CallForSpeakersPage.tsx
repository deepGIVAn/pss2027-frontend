"use client";

import { useState } from "react";
import Image from "next/image";
// import Link from "next/link";
import { motion } from "framer-motion";
import {
  // IconCalendar,
  IconClock,
  IconMapPin,
  IconMail,
  IconArrowUpRight,
  // IconArrowLeft,
  IconSparkles,
  IconCopy,
  IconCheck,
} from "@tabler/icons-react";
import WebLayout from "../components/common/WebLayout";
import Button from "../components/common/Button";
// import { Path } from "../lib/path";

export default function CallForSpeakersPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("info@pss2027.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy email: ", err);
    }
  };

  return (
    <WebLayout header={true} footer={true}>
      <section className="relative z-10 w-full min-h-screen bg-white px-4 pt-40 pb-18 md:pt-44 md:pb-32 overflow-hidden flex flex-col justify-center">
        {/* Modern decorative grid background pattern (like ComingSoonPage) */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_80%,transparent_100%)]" />

        {/* Dual Floating Ambient Glows (Gold and Blue) */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 -z-10 w-[300px] h-[300px] rounded-full bg-[#E3C770]/6 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 -z-10 w-[450px] h-[450px] rounded-full bg-[#007CBA]/5 blur-[120px] pointer-events-none" />

        <div className="max-w-[1440px] w-full mx-auto px-4 md:px-6 relative z-20">

          {/* Responsive Split Screen Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            
            {/* Left Column: Image and Key Highlights Dashboard (lg:col-span-5) */}
            <div className="lg:col-span-5 w-full flex flex-col gap-8">
              
              {/* Image Banner Container with Shadow & Rounded Borders */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="relative aspect-square sm:aspect-square lg:aspect-square w-full overflow-hidden rounded-3xl border border-slate-100 shadow-[0_20px_20px_rgba(0,0,0,0.15)] group"
              >
                <Image
                  src="/images/call-for-speakers.avif"
                  alt="Are You Ready? PSS 2027 Invites Global Voices"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 550px"
                  className="object-cover transition-transform duration-700 scale-[1.01] group-hover:scale-102"
                />
              </motion.div>

              {/* Key Highlights Dashboard */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full"
              >
                {/* Highlight 1: Closing Date */}
                <div className="bg-white border border-slate-200 p-5 rounded-2xl flex flex-col justify-between hover:border-[#007CBA]/30 hover:shadow-[0_15px_30px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 transition-all duration-300 shadow-[0_12px_30px_rgba(0,0,0,0.04)] group">
                  <div className="flex items-center gap-2.5 text-[#007CBA] mb-3">
                    <div className="p-1.5 bg-[#007CBA]/5 rounded-lg shrink-0">
                      <IconClock size={18} className="stroke-[2.5]" />
                    </div>
                    <span className="text-[10px] md:text-[11px] font-bold tracking-wider uppercase text-neutral-400 group-hover:text-[#007CBA] transition-colors">
                      Applications Close
                    </span>
                  </div>
                  <div>
                    <p className="text-base md:text-lg font-bold text-neutral-800 leading-snug">
                      31 July 2026
                    </p>
                    <span className="text-[10px] md:text-xs text-[#007CBA]/80 font-medium">
                      Strict Deadline
                    </span>
                  </div>
                </div>

                {/* Highlight 2: Theme */}
                <div className="bg-white border border-slate-200 p-5 rounded-2xl flex flex-col justify-between hover:border-[#E3C770]/30 hover:shadow-[0_15px_30px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 transition-all duration-300 shadow-[0_12px_30px_rgba(0,0,0,0.04)] group">
                  <div className="flex items-center gap-2.5 text-[#C5A85C] mb-3">
                    <div className="p-1.5 bg-[#E3C770]/8 rounded-lg shrink-0">
                      <IconSparkles size={18} className="stroke-[2.5]" />
                    </div>
                    <span className="text-[10px] md:text-[11px] font-bold tracking-wider uppercase text-neutral-400 group-hover:text-[#C5A85C] transition-colors">
                      Summit Theme
                    </span>
                  </div>
                  <div>
                    <p className="text-[13px] md:text-sm font-bold text-neutral-800 leading-tight uppercase font-unbounded">
                      Amplify To Flourish
                    </p>
                    <span className="text-[9px] md:text-[10px] text-neutral-500 font-medium leading-tight block mt-0.5">
                      Where speakers get seen...
                    </span>
                  </div>
                </div>

                {/* Highlight 3: Venue & Location */}
                <div className="bg-white border border-slate-200 p-5 rounded-2xl flex flex-col justify-between hover:border-[#007CBA]/30 hover:shadow-[0_15px_30px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 transition-all duration-300 shadow-[0_12px_30px_rgba(0,0,0,0.04)] group">
                  <div className="flex items-center gap-2.5 text-[#007CBA] mb-3">
                    <div className="p-1.5 bg-[#007CBA]/5 rounded-lg shrink-0">
                      <IconMapPin size={18} className="stroke-[2.5]" />
                    </div>
                    <span className="text-[10px] md:text-[11px] font-bold tracking-wider uppercase text-neutral-400 group-hover:text-[#007CBA] transition-colors">
                      Venue & Dates
                    </span>
                  </div>
                  <div>
                    <p className="text-[13px] md:text-sm font-bold text-neutral-800 leading-tight">
                      Holiday Inn, Mayur Vihar
                    </p>
                    <span className="text-[10px] md:text-xs text-neutral-500 font-medium block mt-0.5">
                      New Delhi • Jan 9–10, 2027
                    </span>
                  </div>
                </div>

                {/* Highlight 4: Inquiries */}
                <div className="bg-white border border-slate-200 p-5 rounded-2xl flex flex-col justify-between hover:border-[#E3C770]/30 hover:shadow-[0_15px_30px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 transition-all duration-300 shadow-[0_12px_30px_rgba(0,0,0,0.04)] group">
                  <div className="flex items-center gap-2.5 text-[#C5A85C] mb-3">
                    <div className="p-1.5 bg-[#E3C770]/8 rounded-lg shrink-0">
                      <IconMail size={18} className="stroke-[2.5]" />
                    </div>
                    <span className="text-[10px] md:text-[11px] font-bold tracking-wider uppercase text-neutral-400 group-hover:text-[#C5A85C] transition-colors">
                      For Inquiries
                    </span>
                  </div>
                  <div>
                    <a
                      href="mailto:esther@psai.in"
                      className="text-[13px] md:text-sm font-bold text-[#007CBA] hover:underline truncate block"
                    >
                      esther@psai.in
                    </a>
                    <span className="text-[9px] md:text-[10px] text-neutral-500 font-medium block mt-0.5 leading-none">
                      Esther Indurkar (PSAI President)
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Invitation Copy & CTA (lg:col-span-7) */}
            <div className="lg:col-span-7 w-full flex flex-col gap-6 md:gap-8">
              
              {/* Header Titles */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col"
              >
                <span className="text-xs md:text-sm font-bold tracking-[0.25em] text-[#007CBA] uppercase mb-2">
                  Voices That Matter
                </span>
                
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-semibold leading-[1.05] tracking-tight uppercase mb-6 text-black">
                  Call For <br className="hidden md:block"/>
                  <span 
                    // className="animate-text-sweep"
                    // style={{
                    //   backgroundImage: 'linear-gradient(90deg var(--in-oklch), #007CBA 0%, #35B4EB 25%, #E3C770 50%, #35B4EB 75%, #007CBA 100%)'
                    // }}
                  >
                    Speakers
                  </span>
                </h1>

                {/* Accent line with dot */}
                <div className="flex items-center gap-2 my-2">
                  <div className="w-16 h-1 bg-[#007CBA] rounded-full" />
                  <div className="w-1.5 h-1.5 bg-[#007CBA] rounded-full" />
                  {/* <div className="w-1.5 h-1.5 bg-[#E3C770] rounded-full" /> */}
                </div>
              </motion.div>

              {/* Invitation Text Body */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="space-y-6 text-neutral-700 text-sm md:text-base leading-relaxed font-sans"
              >
                <p className="text-lg md:text-xl font-semibold text-neutral-900 leading-snug">
                  The wait is over. India is ready to receive you.
                </p>

                <p>
                  We warmly invite your members to apply as international speakers for our flagship annual
                  convention, the <strong className="text-neutral-900 font-semibold">Professional Speakers Summit (PSS) 2027</strong>.
                  The summit is scheduled for <strong className="text-neutral-900 font-semibold">January 9–10, 2027</strong>, at the conference-friendly IHG property — the <strong className="text-neutral-900 font-semibold">Holiday Inn, Mayur Vihar, New Delhi - 110 091, India</strong>.
                </p>

                <p>
                  The theme for this 9th edition is <strong className="text-neutral-900 uppercase font-semibold">Amplify to Flourish</strong> — 
                  <em className="text-neutral-800 italic block mt-2 pl-4 border-l-2 border-[#E3C770]">
                    &quot;Where speakers get seen, and corporates find voices that deliver.&quot;
                  </em>
                </p>

                <p>
                  We would love for speakers from your association to enrich our summit with their unique perspectives, profound expertise, and inspiring stories. Join global voices on one of the most dynamic speaking stages in India.
                </p>

                <p className="border-t border-slate-100 pt-6">
                  Regards,<br />
                  <strong className="text-neutral-900 font-bold font-unbounded text-xs uppercase tracking-wide">
                    Esther Indurkar
                  </strong>
                  <span className="block text-xs text-neutral-500 font-medium mt-0.5">
                    President — Professional Speakers Association of India (PSAI)
                  </span>
                </p>
              </motion.div>

              {/* Call-to-Action Area */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex flex-col sm:flex-row items-center gap-4 mt-4"
              >
                <a
                  href="https://zfrmz.in/FWC2Jo01dhSDScWtyYOF"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    icon={<IconArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
                    iconPosition="right"
                    className="h-14 px-8 tracking-wider text-xs md:text-sm font-semibold uppercase group shadow-lg shadow-[#007CBA]/15 hover:shadow-xl hover:shadow-[#007CBA]/25"
                  >
                    Apply for speaking opportunity
                  </Button>
                </a>

                <div className="w-full sm:w-auto h-14 px-5 sm:px-6 rounded-full border border-neutral-200 bg-white hover:border-neutral-300 transition-all flex items-center justify-between sm:justify-center gap-3 shadow-sm">
                  <a
                    href="mailto:info@pss2027.com"
                    className="flex items-center gap-2.5 text-left group/mail"
                  >
                    <div className="p-1.5 bg-[#007CBA]/8 rounded-full text-[#007CBA] shrink-0">
                      <IconMail size={16} className="stroke-[2]" />
                    </div>
                    <div className="flex flex-col justify-center">
                      <span className="text-[8px] font-bold tracking-wider uppercase text-neutral-400 leading-none">
                        Contact Coordinator
                      </span>
                      <span className="text-xs sm:text-[13px] font-semibold tracking-tight text-neutral-800 group-hover/mail:text-[#007CBA] transition-colors leading-tight mt-0.5">
                        info@pss2027.com
                      </span>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-1.5 -mr-1 rounded-full hover:bg-neutral-100 text-neutral-400 hover:text-neutral-800 transition-all cursor-pointer active:scale-90"
                    title="Copy email to clipboard"
                    aria-label="Copy coordinator email address"
                  >
                    {copied ? (
                      <IconCheck size={16} className="text-emerald-600 stroke-[2.5]" />
                    ) : (
                      <IconCopy size={16} />
                    )}
                  </button>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>
    </WebLayout>
  );
}
