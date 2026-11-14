"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  IconSearch,
  IconX,
  IconChevronDown,
  IconInfoCircle,
} from "@tabler/icons-react";
import WebLayout from "../components/common/WebLayout";
import Button from "../components/common/Button";
import { DELEGATE_CATEGORIES, getDelegateCategoryKeys, getDelegateCategoriesMatched } from "../lib/delegates-category";
import { formatLinkedInUrl } from "../lib/delegate-helper";

export interface Delegate {
  slug: string;
  fullname: string;
  moniker: string;
  problem_solved: string;
  categories: string;
  linkedin: string;
  image_path: string;
  introduction: string;
  q1: string;
  q2: string;
  q3: string;
  q4: string;
  q5: string;
  added_time: string;
  referrer_name: string;
  task_owner: string;
}

interface DelegatesPageProps {
  initialDelegates: Delegate[];
}

const PAGE_SIZE = 9;

function hasRealImage(imagePath: string | undefined) {
  const path = imagePath?.trim() || "";
  if (!path) return false;
  // Placeholder / empty avatar is the default "details awaited" state, not a profile.
  if (path.includes("placeholder")) return false;
  return true;
}

function hasDelegateProfile(delegate: Delegate) {
  return Boolean(
    delegate.moniker?.trim() ||
    delegate.introduction?.trim() ||
    hasRealImage(delegate.image_path) ||
    delegate.linkedin?.trim() ||
    delegate.problem_solved?.trim() ||
    delegate.categories?.trim()
  );
}

export default function DelegatesPage({ initialDelegates = [] }: DelegatesPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Filter delegates based on search query and category dropdown selection
  const filteredDelegates = useMemo(() => {
    return initialDelegates.filter((d) => {
      // 1. Search Query Filter
      const matchesSearch =
        searchQuery.trim() === "" ||
        d.fullname.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.moniker.toLowerCase().includes(searchQuery.toLowerCase()) ||
        getDelegateCategoriesMatched(d.categories).some((cat) =>
          cat.value.toLowerCase().includes(searchQuery.toLowerCase())
        );

      // 2. Category Dropdown Filter
      const matchesCategory =
        selectedCategory === "all" ||
        getDelegateCategoryKeys(d.categories).includes(selectedCategory);

      return matchesSearch && matchesCategory;
    });
  }, [initialDelegates, searchQuery, selectedCategory]);

  const visibleDelegates = useMemo(
    () => filteredDelegates.slice(0, visibleCount),
    [filteredDelegates, visibleCount]
  );

  const hasMore = visibleCount < filteredDelegates.length;
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!hasMore || !sentinel) return;

    const total = filteredDelegates.length;
    // Recreated per batch: an observer only fires on intersection changes, so a
    // sentinel that stays in view after a batch renders needs a fresh observer.
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((count) => Math.min(count + PAGE_SIZE, total));
        }
      },
      { rootMargin: "300px" }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, visibleCount, filteredDelegates.length]);

  // Reset filters
  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <WebLayout header={true} footer={true}>
      <section className="relative z-10 w-full min-h-screen bg-white px-4 pt-36 md:pt-48 pb-20 overflow-hidden flex flex-col items-center">
        {/* Modern decorative grid background pattern matching ComingSoonPage */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

        {/* Dual Floating Ambient Glows */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 -z-10 w-[300px] h-[300px] rounded-full bg-[#E3C770]/6 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 -z-10 w-[450px] h-[450px] rounded-full bg-[#007CBA]/5 blur-[120px] pointer-events-none" />

        <div className="max-w-[1280px] w-full mx-auto px-4 relative z-20 flex flex-col gap-10">
          
          {/* Header Title Section */}
          <div className="text-center max-w-4xl mx-auto flex flex-col gap-4">
            <h1 className="text-[34px] md:text-[64px] leading-[1.05] font-semibold tracking-[-0.03em] uppercase animate-hero-rise animation-delay-200">
               Meet Our <span className="text-[var(--blue-primary)]">Delegates</span>
            </h1>
            <p className="text-slate-500 text-sm md:text-base font-normal leading-relaxed">
              Explore and connect with the global delegation, industry visionaries, and expert practitioners joining the Professional Speakers Summit 2027.
            </p>
          </div>

          {/* Filter, Search and Control Bar */}
          <div id="delegates-list-section" className="w-full flex flex-col md:flex-row gap-4 items-center bg-white/70 backdrop-blur-md p-4 rounded-3xl border border-slate-100 shadow-sm">
            {/* Search Input Box */}
            <div className="relative flex-1 w-full">
              <IconSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Search by name, moniker, category..."
                className="w-full bg-slate-50 border border-slate-200/80 focus:border-[var(--blue-primary)] hover:border-slate-300 rounded-full px-5 py-3 pl-12 text-sm text-slate-800 placeholder-slate-400 focus:outline-none transition-all duration-200"
              />
              {searchQuery && (
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <IconX className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category Select Dropdown */}
            <div className="relative w-full md:w-72">
              <select
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="w-full bg-slate-50 border border-slate-200/80 focus:border-[var(--blue-primary)] hover:border-slate-300 rounded-full px-5 py-3 pr-10 text-sm text-slate-700 focus:outline-none appearance-none cursor-pointer transition-all duration-200 font-medium"
              >
                <option value="all">All</option>
                {Object.entries(DELEGATE_CATEGORIES)
                  .filter(([key]) => key !== "all")
                  .map(([key, value]) => (
                    <option key={key} value={key}>
                      {value}
                    </option>
                  ))}
              </select>
              <IconChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
            </div>

            {/* Reset Button */}
            <Button
              variant="outline"
              size="md"
              onClick={handleResetFilters}
              disabled={searchQuery.trim() === "" && selectedCategory === "all"}
              className="w-full md:w-auto px-6 h-11 text-xs font-semibold uppercase border-slate-200 bg-white hover:border-slate-300 hover:bg-white text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Reset Filters
            </Button>
          </div>

          {/* Listing Grid */}
          <div className="min-h-[400px]">
            {filteredDelegates.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center bg-slate-50/50 border border-dotted border-slate-200 rounded-3xl">
                <IconInfoCircle className="w-12 h-12 text-slate-300 mb-3" />
                <p className="text-slate-500 font-medium text-lg">No delegates found matching your filters.</p>
                <button
                  onClick={handleResetFilters}
                  className="mt-3 text-sm text-[var(--blue-primary)] font-semibold hover:underline"
                >
                  Clear search and filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {visibleDelegates.map((delegate) => {
                    const profileAvailable = hasDelegateProfile(delegate);
                    const card = (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className={`group bg-white border border-slate-100 rounded-3xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition-all duration-350 flex flex-col gap-5 relative overflow-hidden h-full ${
                          profileAvailable
                            ? "hover:shadow-[0_12px_32px_rgba(0,124,186,0.06)] hover:border-[var(--blue-primary)]/20 cursor-pointer"
                            : ""
                        }`}
                      >
                        {profileAvailable ? (
                          <span className="absolute bottom-0 left-0 w-0 h-1 bg-[var(--blue-primary)] group-hover:w-full transition-all duration-500" />
                        ) : (
                          <div className="absolute -bottom-3 -right-3 w-28 h-28 opacity-[0.16] pointer-events-none select-none z-0">
                            <Image
                              src="/images/logo2.png"
                              alt=""
                              fill
                              sizes="112px"
                              className="object-contain"
                            />
                          </div>
                        )}

                        {/* Top section: Row of Image and Name/Moniker */}
                        <div className="flex gap-5 items-start relative z-10">
                          {/* Left: Image Box */}
                          <div className="w-28 h-28 sm:w-32 sm:h-32 relative rounded-2xl overflow-hidden bg-slate-100 border border-slate-100 shrink-0 shadow-inner">
                            <Image
                              src={delegate.image_path || "/images/delegates/placeholder.png"}
                              alt={delegate.fullname}
                              fill
                              sizes="(max-width: 640px) 112px, 128px"
                              className="object-cover object-[center_20%] transition-transform duration-500"
                            />
                          </div>

                          {/* Right: Details */}
                          <div className="flex-1 min-w-0 flex flex-col justify-start pt-1">
                            <div className="flex items-start justify-between gap-1.5">
                              <h3 className={`font-bold text-slate-800 text-base sm:text-lg transition-colors duration-200 line-clamp-2 leading-snug ${
                                profileAvailable ? "group-hover:text-[var(--blue-primary)]" : ""
                              }`}>
                                {delegate.fullname}
                              </h3>
                              {delegate.linkedin && (
                                <a
                                  href={formatLinkedInUrl(delegate.linkedin)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="shrink-0 transition-opacity duration-200 hover:opacity-85"
                                  title="LinkedIn Profile"
                                >
                                  <Image
                                    src="/images/linkedin-icon.png"
                                    alt="LinkedIn"
                                    width={20}
                                    height={20}
                                    unoptimized
                                    className="w-8 h-8 object-contain relative -top-7 -right-6"
                                  />
                                </a>
                              )}
                            </div>
                            
                            {/* Accent line below name */}
                            <div className="w-8 h-[2px] bg-[var(--blue-primary)]/80 my-2 rounded-full" />
                            
                            {delegate.moniker?.trim() ? (
                              <p className="text-[11px] sm:text-xs font-semibold text-[var(--blue-primary)] uppercase tracking-wide line-clamp-2 leading-relaxed">
                                {delegate.moniker}
                              </p>
                            ) : !profileAvailable ? (
                              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#CEAC44]">
                                Details Awaited
                              </p>
                            ) : null}
                          </div>
                        </div>

                        {/* Bottom Section: Biography */}
                        {delegate.introduction && (
                          <div className="border-t border-slate-100/80 pt-4 flex flex-col gap-1.5">
                            <p className="text-slate-500 text-xs font-normal leading-relaxed line-clamp-2">
                              {delegate.introduction}
                            </p>
                          </div>
                        )}
                        
                        {profileAvailable ? (
                          <div className="flex items-center gap-1 text-[10px] text-slate-400 font-semibold uppercase group-hover:text-[var(--blue-primary)] transition-colors duration-300 mt-auto pt-2">
                            <span>View Profile</span>
                            <span className="inline-block transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                          </div>
                        ) : null}
                      </motion.div>
                    );

                    if (!profileAvailable) {
                      return (
                        <div key={delegate.slug || delegate.fullname}>
                          {card}
                        </div>
                      );
                    }

                    return (
                      <Link
                        href={`/delegates/${delegate.slug}`}
                        key={delegate.slug || delegate.fullname}
                        className="block no-underline"
                      >
                        {card}
                      </Link>
                    );
                  })}
              </div>
            )}
          </div>

          {filteredDelegates.length > 0 && (
            <div className="flex flex-col items-center gap-4 mt-8 pt-6 border-t border-slate-100">
              <span className="text-sm text-slate-500 font-medium">
                Showing <strong className="text-slate-800">{visibleDelegates.length}</strong> of <strong className="text-slate-800">{filteredDelegates.length}</strong> Delegates
              </span>

              {hasMore && (
                <div ref={sentinelRef} className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                  <span className="h-4 w-4 rounded-full border-2 border-[var(--blue-primary)]/20 border-t-[var(--blue-primary)] animate-spin" />
                  Loading more delegates...
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </WebLayout>
  );
}
