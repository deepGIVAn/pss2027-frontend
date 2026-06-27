"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  IconSearch,
  IconX,
  IconChevronLeft,
  IconChevronRight,
  IconChevronDown,
  IconUser,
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

export default function DelegatesPage({ initialDelegates = [] }: DelegatesPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 9;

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

  // Total pages calculation
  const totalPages = Math.ceil(filteredDelegates.length / itemsPerPage);

  // Paginated delegates slice
  const paginatedDelegates = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredDelegates.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredDelegates, currentPage, itemsPerPage]);

  // Handle page changes
  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      // Smoothly scroll back to top of listing section
      const topSection = document.getElementById("delegates-list-section");
      if (topSection) {
        topSection.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  // Reset filters
  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setCurrentPage(1);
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
              Delegates <span className="text-[var(--blue-primary)]">Directory</span>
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
                  setCurrentPage(1); // reset to page 1 on search
                }}
                placeholder="Search by name, moniker, category..."
                className="w-full bg-slate-50 border border-slate-200/80 focus:border-[var(--blue-primary)] hover:border-slate-300 rounded-full px-5 py-3 pl-12 text-sm text-slate-800 placeholder-slate-400 focus:outline-none transition-all duration-200"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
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
                  setCurrentPage(1); // reset to page 1 on filter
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
              <motion.div 
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                <AnimatePresence mode="popLayout">
                  {paginatedDelegates.map((delegate) => (
                    <Link
                      href={`/delegates/${delegate.slug}`}
                      key={delegate.fullname}
                      className="block no-underline"
                    >
                      <motion.div
                        layout
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                        className="group bg-white border border-slate-100 rounded-3xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_32px_rgba(0,124,186,0.06)] hover:border-[var(--blue-primary)]/20 transition-all duration-350 cursor-pointer flex flex-col gap-5 relative overflow-hidden h-full"
                      >
                        {/* Interactive hover border line effect */}
                        <span className="absolute bottom-0 left-0 w-0 h-1 bg-[var(--blue-primary)] group-hover:w-full transition-all duration-500" />

                        {/* Top section: Row of Image and Name/Moniker */}
                        <div className="flex gap-5 items-start">
                          {/* Left: Image Box */}
                          <div className="w-28 h-28 sm:w-32 sm:h-32 relative rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 shrink-0 shadow-inner">
                            {delegate.image_path ? (
                              <Image
                                src={delegate.image_path}
                                alt={delegate.fullname}
                                fill
                                sizes="(max-width: 640px) 112px, 128px"
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-300">
                                <IconUser className="w-14 h-14" />
                              </div>
                            )}
                          </div>

                          {/* Right: Details */}
                          <div className="flex-1 min-w-0 flex flex-col justify-start pt-1">
                            <div className="flex items-start justify-between gap-1.5">
                              <h3 className="font-bold text-slate-800 text-base sm:text-lg group-hover:text-[var(--blue-primary)] transition-colors duration-200 line-clamp-2 leading-snug">
                                {delegate.fullname}
                              </h3>
                              {delegate.linkedin && (
                                <a
                                  href={formatLinkedInUrl(delegate.linkedin)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()} // Prevent navigation when clicking LinkedIn link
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
                            
                            <p className="text-[11px] sm:text-xs font-semibold text-[var(--blue-primary)] uppercase tracking-wide line-clamp-2 leading-relaxed">
                              {delegate.moniker || "Delegate"}
                            </p>
                          </div>
                        </div>

                        {/* Bottom Section: Biography */}
                        {delegate.introduction && (
                          <div className="border-t border-slate-100/80 pt-4 flex flex-col gap-1.5">
                            {/* <div className="text-[11px] sm:text-xs font-bold text-[var(--blue-primary)] tracking-wider uppercase">
                              Biography
                            </div> */}
                            <p className="text-slate-500 text-xs font-normal leading-relaxed line-clamp-2">
                              {delegate.introduction}
                            </p>
                          </div>
                        )}
                        
                        {/* View Profile Indicator at very bottom right */}
                        <div className="flex items-center gap-1 text-[10px] text-slate-400 font-semibold uppercase group-hover:text-[var(--blue-primary)] transition-colors duration-300 mt-auto pt-2">
                          <span>View Profile</span>
                          <span className="inline-block transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                        </div>
                      </motion.div>
                    </Link>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 pt-6 border-t border-slate-100">
              <span className="text-sm text-slate-500 font-medium">
                Showing <strong className="text-slate-800">{Math.min(filteredDelegates.length, (currentPage - 1) * itemsPerPage + 1)}-{Math.min(filteredDelegates.length, currentPage * itemsPerPage)}</strong> of <strong className="text-slate-800">{filteredDelegates.length}</strong> Delegates
              </span>
              
              <div className="flex items-center gap-1.5">
                {/* Prev Button */}
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent transition-all duration-200"
                  aria-label="Previous Page"
                >
                  <IconChevronLeft className="w-5 h-5" />
                </button>

                {/* Page number buttons */}
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const pageNum = idx + 1;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => handlePageChange(pageNum)}
                      className={`w-10 h-10 rounded-full text-sm font-semibold transition-all duration-200 ${
                        currentPage === pageNum
                          ? "bg-[var(--blue-primary)] text-white shadow-md shadow-[var(--blue-primary)]/10"
                          : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                {/* Next Button */}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent transition-all duration-200"
                  aria-label="Next Page"
                >
                  <IconChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </WebLayout>
  );
}
