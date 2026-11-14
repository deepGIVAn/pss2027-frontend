"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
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
import { getDelegateCategoriesMatched } from "../lib/delegates-category";
import { formatLinkedInUrl } from "../lib/delegate-helper";
import Button from "../components/common/Button";
import { Delegate } from "./DelegatesPage";
import ImageWithLoader from "../components/common/ImageWithLoader";

interface DelegateProfilePageProps {
  delegate: Delegate;
}

export default function DelegateProfilePage({ delegate }: DelegateProfilePageProps) {
  const [copied, setCopied] = useState(false);
  const router = useRouter();

  if (!delegate) {
    return null;
  }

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

  // Helper to retrieve matched categories as formatted pills
  const renderCategoriesPills = (csvCategories: string) => {
    const matched = getDelegateCategoriesMatched(csvCategories);
    if (matched.length === 0) return null;
    return matched.map(({ key, value }) => (
      <span
        key={key}
        className="text-[10px] sm:text-[11px] font-semibold bg-slate-100 text-slate-600 px-3 py-1.5 rounded-full border border-slate-200/50 inline-block"
      >
        {value}
      </span>
    ));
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
                    className="object-cover object-[center_20%]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-300">
                    <IconUser className="w-20 h-20" />
                  </div>
                )}
              </div>

              {/* See All Delegates Button */}
              <Button
                variant="primary"
                size="lg"
                onClick={() => router.push("/delegates")}
                className="w-full max-w-[280px] sm:max-w-[320px] h-14 px-8 tracking-wider text-xs md:text-sm font-semibold uppercase group text-white border-none cursor-pointer"
                icon={<IconChevronLeft className="w-4 h-4" />}
                iconPosition="left"
              >
                See all delegates
              </Button>
            </div>

            {/* Right Side: Details Card Block */}
            <div className="lg:col-span-8 w-full">
              <div className="bg-white rounded-[32px] border border-slate-100 group/card shadow-xl p-6 sm:p-10 md:p-12 relative z-10 flex flex-col gap-6">

                {/* Brand watermark background pattern */}
                <div className="absolute right-0 md:-right-10 top-4 w-[120px] h-[120px] md:w-[240px] md:h-[100px] opacity-[0.15] group-hover/card:opacity-[0.25] transition-opacity duration-300 pointer-events-none select-none z-0">
                  <ImageWithLoader
                    src="/images/logo2.png"
                    alt=""
                    fill
                    sizes="120px"
                    loading="lazy"
                    className="object-contain"
                    useSkeleton={false}
                  />
                </div>

                {/* Meta Header block: Category label + Share button */}
                <div className="flex items-center justify-between border-b border-slate-50 pb-4">
                  <span className="text-[10px] sm:text-xs font-bold text-(--yellow-primary) tracking-widest uppercase">
                    PSS 2027 Delegate
                  </span>
                  
                  {/* <Button
                    variant="outline"
                    size="lg"
                    onClick={handleShare}
                    className="h-14 px-8 tracking-wider text-xs md:text-sm font-semibold uppercase group border-slate-200 bg-white hover:border-slate-300 hover:bg-white text-slate-600 cursor-pointer shadow-sm"
                    icon={copied ? <IconCheck className="w-4 h-4 text-green-500" /> : <IconShare className="w-4 h-4" />}
                    iconPosition="left"
                  >
                    {copied ? "Copied!" : "Share"}
                  </Button> */}
                </div>

                {/* Profile Title and Moniker details */}
                <div className="flex flex-col gap-3">
                  <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
                    {delegate.fullname}
                  </h1>
                  {delegate.moniker?.trim() ? (
                    <p className="text-base md:text-lg font-semibold text-[var(--blue-primary)] uppercase tracking-wide leading-relaxed">
                      {delegate.moniker}
                    </p>
                  ) : null}
                </div>

                {/* Body Content Sections */}
                <div className="flex flex-col gap-8 mt-2">
                  {/* Focus / Problem Solved */}
                  {delegate.problem_solved && (
                    <div className="flex flex-col gap-2.5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-(--yellow-primary) flex items-center gap-1.5">
                        {/* <IconBriefcase className="w-4 h-4 text-[var(--blue-primary)]" /> */}
                        What I solve
                      </h4>
                      <blockquote className="text-base font-semibold text-slate-800 pl-4 border-l-4 border-[var(--yellow-primary)] py-1 italic leading-relaxed">
                        &ldquo;{delegate.problem_solved}&rdquo;
                      </blockquote>
                    </div>
                  )}

                  {/* Profile Description */}
                  {delegate.introduction && (
                    <div className="flex flex-col gap-2.5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-(--yellow-primary) flex items-center gap-1.5">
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
                    <Button
                      href={formatLinkedInUrl(delegate.linkedin)}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      size="lg"
                      className="h-14 px-8 tracking-wider text-xs md:text-sm font-semibold uppercase text-white border-none cursor-pointer"
                      icon={<IconBrandLinkedin className="w-5 h-5" />}
                      iconPosition="left"
                    >
                      LinkedIn
                    </Button>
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
