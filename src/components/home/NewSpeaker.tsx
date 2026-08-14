"use client";

import Image from "next/image";
import { IconCalendar, IconMapPin } from "@tabler/icons-react";

export default function NewSpeaker() {
    return (
        <section className="w-full bg-black-primary text-white pt-16 md:pt-20 px-4 md:px-6">
            <div className="max-w-[1440px] mx-auto">
                {/* Centered Heading like CorporateIndustry */}
                <div className="relative mx-auto w-full max-w-[1440px] mb-8 md:mb-12 flex flex-col items-center">
                    <div className="max-w-5xl text-center">
                        <h2 className="heading-1 uppercase">
                            SPEAKERS AT PSS 2027
                        </h2>
                    </div>
                </div>

                {/* Banner Card */}
                <div className="relative w-full rounded-[24px] overflow-hidden bg-black shadow-sm shadow-2xl min-h-[380px] sm:min-h-[440px] md:min-h-[600px] flex flex-col justify-between">

                    {/* Background Image Container with Bottom Gradient */}
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/maria_franzoni.avif"
                            alt="Maria Franzoni"
                            fill
                            priority
                            className="object-contain object-bottom lg:object-[10%_bottom] xl:object-[20%_bottom] scale-100 lg:scale-95 xl:scale-105 origin-bottom"
                        />
                        {/* Bottom Ellipse Glow Gradient with #CEAC44 */}
                        <div
                            className="absolute bottom-0 left-0 right-0 h-[140px] sm:h-[200px] z-10 pointer-events-none"
                            style={{
                                background: `radial-gradient(ellipse 80% 100% at 50% 100%, rgba(206, 172, 68, 0.85) 0%, rgba(206, 172, 68, 0.4) 45%, transparent 100%)`
                            }}
                        />
                        {/* Dark overlay on right side for high contrast text readability */}
                        <div
                            className="absolute inset-0 z-10 pointer-events-none"
                            style={{
                                background: `linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.4) 60%, rgba(0, 0, 0, 0.6) 100%)`
                            }}
                        />
                    </div>

                    {/* Mobile-only Top Right Flag Badge (Flag Only, No Background) */}
                    <div className="sm:hidden absolute top-4 right-4 z-30 inline-flex items-center">
                        <Image
                            src="/images/flags/flag-of-the-united-kingdom.png"
                            alt="United Kingdom"
                            width={40}
                            height={40}
                            className="object-cover rounded-[2px]"
                        />
                    </div>

                    {/* Content Overlay */}
                    <div className="absolute inset-0 z-20 flex flex-col justify-end lg:justify-center items-center lg:items-end p-6 sm:p-8 md:p-10 lg:p-12 xl:p-16">
                        <div className="w-full max-w-sm sm:max-w-md lg:max-w-md xl:max-w-xl flex flex-col items-center text-center lg:mr-4 xl:mr-8">
                            {/* Desktop/Tablet Centered Pill Badge */}
                            <div className="hidden sm:inline-flex mb-3 md:mb-4 items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-black font-semibold text-xs sm:text-sm tracking-wide shadow-md">
                                <Image
                                    src="/images/flags/flag-of-the-united-kingdom.png"
                                    alt="United Kingdom"
                                    width={30}
                                    height={25}
                                    className="object-cover rounded-[2px]"
                                />
                                <span>United Kingdom</span>
                            </div>
                            <h2 className="text-2xl sm:text-4xl lg:text-4xl xl:text-6xl font-bold uppercase tracking-tight text-white drop-shadow-md leading-tight">
                                Maria Franzoni
                            </h2>
                            <p className="mt-2 md:mt-3 text-[11px] sm:text-xs lg:text-sm xl:text-base font-semibold tracking-[0.18em] text-neutral-200 uppercase drop-shadow-sm leading-relaxed">
                                FORMER INTERNATIONAL SPEAKER BUREAU OWNER AND AGENT,{" "}
                                <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#E3C770] via-[#F5E2A3] to-[#E3C770]">
                                    AUTHOR OF THE BOOKABILITY FORMULA™
                                </span>
                            </p>
                            <div className="mt-3 sm:mt-4 flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-xs sm:text-sm md:text-base font-medium text-white/90">
                                <div className="flex items-center gap-1.5 sm:gap-2 bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
                                    <IconCalendar className="w-4 h-4 sm:w-5 sm:h-5 text-[#CEAC44]" />
                                    <span>9-10th JAN 2027</span>
                                </div>
                                <div className="flex items-center gap-1.5 sm:gap-2 bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
                                    <IconMapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#CEAC44]" />
                                    <span>New Delhi</span>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
