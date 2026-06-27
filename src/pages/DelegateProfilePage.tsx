"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  IconBrandLinkedin,
  IconChevronLeft,
  IconShare,
  IconCheck,
  IconUser,
  IconBriefcase,
  IconMessageCircle,
} from "@tabler/icons-react";
import WebLayout from "../components/common/WebLayout";
import { DELEGATE_CATEGORIES, DelegateCategoryKey } from "../lib/delegates-category";
import { formatLinkedInUrl } from "../lib/delegate-helper";
import { Delegate } from "./DelegatesPage";

interface DelegateProfilePageProps {
  delegate: Delegate;
}

export default function DelegateProfilePage({ delegate }: DelegateProfilePageProps) {
  const [copied, setCopied] = useState(false);

  // Clipboard copy for share
  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Safe checks for empty question/answer entries
  const getInterviewQuestions = () => {
    const list = [];
    if (delegate.q1 && delegate.q1.trim() !== ".." && delegate.q1.trim() !== ".") {
      list.push(delegate.q1);
    }
    if (delegate.q2 && delegate.q2.trim() !== ".." && delegate.q2.trim() !== ".") {
      list.push(delegate.q2);
    }
    if (delegate.q3 && delegate.q3.trim() !== ".." && delegate.q3.trim() !== ".") {
      list.push(delegate.q3);
    }
    if (delegate.q4 && delegate.q4.trim() !== ".." && delegate.q4.trim() !== ".") {
      list.push(delegate.q4);
    }
    if (delegate.q5 && delegate.q5.trim() !== ".." && delegate.q5.trim() !== ".") {
      list.push(delegate.q5);
    }
    return list;
  };

  // Helper to split comma categories into readable names
  const renderCategoriesPills = (csvCategories: string) => {
    if (!csvCategories) return null;
    return csvCategories
      .split(",")
      .map((slug) => slug.trim())
      .filter((slug) => slug !== "")
      .map((slug) => {
        const displayName = DELEGATE_CATEGORIES[slug as DelegateCategoryKey] || slug;
        return (
          <span
            key={slug}
            className="text-[10px] sm:text-[11px] font-semibold bg-slate-100 text-slate-600 px-3 py-1.5 rounded-full border border-slate-200/50 inline-block"
          >
            {displayName}
          </span>
        );
      });
  };

  return (
    <WebLayout header={true} footer={true}>
      <div className="relative w-full min-h-screen bg-white pb-24 overflow-x-clip">
        {/* Modern decorative grid background pattern matching ComingSoonPage */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

        {/* Dual Floating Ambient Glows */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 -z-10 w-[300px] h-[300px] rounded-full bg-[#E3C770]/6 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 -z-10 w-[450px] h-[450px] rounded-full bg-[#007CBA]/5 blur-[120px] pointer-events-none" />

        {/* Top Header Banner block */}
        <div className="h-64 md:h-80 w-full bg-black-primary relative overflow-hidden">
          {/* Subtle overlay elements for banner texture */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/15 pointer-events-none" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        </div>

        {/* Main Content Area */}
        <div className="max-w-[1200px] mx-auto px-4 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mt-[-60px] md:mt-[-130px]">
            
            {/* Left Side: Photo Card and Back Button */}
            <div className="lg:col-span-4 w-full flex flex-col gap-6 items-center lg:items-start lg:sticky lg:top-28">
              {/* Photo Box Container */}
              <div className="relative aspect-[3/4] w-full max-w-[280px] sm:max-w-[320px] rounded-[32px] overflow-hidden bg-slate-50 border border-slate-100 shadow-xl z-20">
                {delegate.image_path ? (
                  <Image
                    src={delegate.image_path}
                    alt={delegate.fullname}
                    fill
                    priority
                    sizes="(max-width: 1024px) 320px, 280px"
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-300">
                    <IconUser className="w-20 h-20" />
                  </div>
                )}
              </div>

              {/* See All Delegates Button */}
              <Link
                href="/delegates"
                className="w-full max-w-[280px] sm:max-w-[320px] bg-slate-900 hover:bg-slate-800 text-white py-3.5 px-6 rounded-2xl transition-all duration-200 font-semibold uppercase text-xs tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-lg focus:outline-none"
              >
                <IconChevronLeft className="w-4 h-4" />
                <span>See all delegates</span>
              </Link>
            </div>

            {/* Right Side: Details Card Block */}
            <div className="lg:col-span-8 w-full">
              <div className="bg-white rounded-[32px] border border-slate-100 shadow-xl p-6 sm:p-10 md:p-12 relative z-10 flex flex-col gap-6">
                
                {/* Meta Header block: Category label + Share button */}
                <div className="flex items-center justify-between border-b border-slate-50 pb-4">
                  <span className="text-[10px] sm:text-xs font-bold text-slate-400 tracking-widest uppercase">
                    PSS 2027 Delegate
                  </span>
                  
                  <button
                    onClick={handleShare}
                    className="flex items-center gap-1.5 border border-slate-200 hover:bg-slate-50 active:bg-slate-100/50 px-4 py-2 rounded-full text-xs font-semibold text-slate-600 transition-all duration-200 shadow-sm cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <IconCheck className="w-3.5 h-3.5 text-green-500" />
                        <span className="text-green-600">Copied!</span>
                      </>
                    ) : (
                      <>
                        <IconShare className="w-3.5 h-3.5" />
                        <span>Share</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Profile Title and Moniker details */}
                <div className="flex flex-col gap-3">
                  <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
                    {delegate.fullname}
                  </h1>
                  <p className="text-base md:text-lg font-semibold text-[var(--blue-primary)] uppercase tracking-wide leading-relaxed">
                    {delegate.moniker}
                  </p>
                </div>

                {/* Body Content Sections */}
                <div className="flex flex-col gap-8 mt-2">
                  {/* Focus / Problem Solved */}
                  {delegate.problem_solved && (
                    <div className="flex flex-col gap-2.5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        {/* <IconBriefcase className="w-4 h-4 text-[var(--blue-primary)]" /> */}
                        Problem Solved
                      </h4>
                      <blockquote className="text-base font-semibold text-slate-800 pl-4 border-l-4 border-[var(--blue-primary)] py-1 italic leading-relaxed">
                        &ldquo;{delegate.problem_solved}&rdquo;
                      </blockquote>
                    </div>
                  )}

                  {/* Profile Description */}
                  {delegate.introduction && (
                    <div className="flex flex-col gap-2.5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        {/* <IconUser className="w-4 h-4 text-[var(--blue-primary)]" /> */}
                        Biography
                      </h4>
                      <p className="text-slate-600 text-sm sm:text-base leading-relaxed whitespace-pre-line font-normal">
                        {delegate.introduction}
                      </p>
                    </div>
                  )}

                  {/* Interview Q&As */}
                  {/* {getInterviewQuestions().length > 0 && (
                    <div className="flex flex-col gap-4 mt-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        <IconMessageCircle className="w-4 h-4 text-[var(--blue-primary)]" />
                        Summit Interviews & Insights
                      </h4>
                      
                      <div className="flex flex-col gap-4">
                        {getInterviewQuestions().map((qaPair, idx) => (
                          <div
                            key={idx}
                            className="bg-slate-50 border border-slate-100 p-5 rounded-2xl flex flex-col gap-2"
                          >
                            <span className="text-[10px] font-bold text-[var(--blue-primary)] uppercase tracking-widest">
                              Prompt {idx + 1}
                            </span>
                            <p className="text-slate-800 text-sm sm:text-base font-bold leading-relaxed">
                              {qaPair}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )} */}
                </div>

                {/* Footer Section: Categories & LinkedIn */}
                <div className="mt-0 border-t border-slate-100 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {renderCategoriesPills(delegate.categories)}
                  </div>
                  
                  {delegate.linkedin && (
                    <a
                      href={formatLinkedInUrl(delegate.linkedin)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-[#0077B5] hover:bg-[#0077B5]/90 text-white px-6 py-3 rounded-full text-xs font-bold transition-all duration-200 shadow-md hover:shadow-lg"
                    >
                      <IconBrandLinkedin className="w-5 h-5" />
                      <span>LinkedIn</span>
                    </a>
                  )}
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </WebLayout>
  );
}
