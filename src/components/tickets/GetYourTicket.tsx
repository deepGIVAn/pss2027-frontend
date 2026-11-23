"use client";

import Image from "next/image";
import React, { useCallback, useEffect, useState } from "react";
import Button from "../common/Button";

interface TicketProps {
    title: string;
    subtitle?: string;
    price?: string;
    inclusions?: string;
    image?: string;
    imageAlt?: string;
    link?: string;
    isComingSoon?: boolean;
    theme?: "gold";
    hidePrice?: boolean;
    opensModal?: boolean;
}

const GOLD = "#CEAC44";
const BLUE = "#007CBA";
const BLUE_HOVER = "#006699";
const NAVY = "#0A2540";
/** Same gold gradient as homepage “Chair” highlight */
const GOLD_GRADIENT = "linear-gradient(to right, #E3C770, #F5E2A3, #E3C770)";
const GOLD_GRADIENT_HOVER = "linear-gradient(to right, #D4B45C, #E8D08A, #D4B45C)";

const corporatePasses = [
    {
        name: "Corporates Day 1",
        price: "₹9,999",
        note: "(includes Gala Dinner & Awards Night)",
        link: "https://rzp.io/rzp/aKp3y7mA",
    },
    {
        name: "Corporates Day 2",
        price: "₹7,500",
        note: undefined,
        link: "https://rzp.io/rzp/72idyWV",
    },
    {
        name: "Corporates Full Pass",
        price: "₹15,250",
        note: "(Includes Gala Dinner & Awards Night)",
        link: "https://rzp.io/rzp/B5AzmPQ",
    },
];

const ticketsData: TicketProps[] = [
    {
        title: "CORPORATE SPECIAL",
        theme: "gold",
        hidePrice: true,
        opensModal: true,
    },
    {
        title: "PSAI MEMBERS",
        price: "INR 16,999",
        inclusions: "Includes GST",
        link: "https://rzp.io/rzp/Y3eIfnS",
    },
    {
        title: "NON MEMBERS",
        price: "INR 17,999",
        inclusions: "Includes GST",
        link: "https://rzp.io/rzp/tIiGfRLi",
    },
    {
        title: "GSF AFFILIATED ASSOCIATIONS",
        price: "INR 17,999",
        inclusions: "Includes GST",
        link: "https://rzp.io/rzp/QGL3BW8g",
    },
    {
        title: "IMPACTFUL SPEAKERS",
        price: "INR 1,180",
        inclusions: "INR 999 + 18% GST",
        link: "https://rzp.io/rzp/hmb10j3D",
    },
    {
        title: "PROFESSIONAL SHOWREEL",
        price: "INR 10,000",
        inclusions: "Exclusively for PSS 2027 delegates",
        link: "https://rzp.io/rzp/subctgj5",
    },
    {
        title: "PROFESSIONAL HEADSHOT",
        price: "INR 3,500",
        inclusions: "Exclusively for PSS 2027 delegates",
        link: "https://rzp.io/rzp/n1y0Xp0g",
    },
    {
        title: "BOOK LAUNCH",
        price: "INR 9,999",
        inclusions: "For PSAI members",
        link: "https://rzp.io/rzp/72N7jl7",
    },
];

function CorporatePassesModal({
    isOpen,
    onClose,
}: {
    isOpen: boolean;
    onClose: () => void;
}) {
    useEffect(() => {
        if (!isOpen) return;

        document.body.style.overflow = "hidden";

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKeyDown);

        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
                aria-hidden="true"
            />

            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="corporate-passes-title"
                className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
                <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4 sm:px-8 sm:pt-8">
                    <h2
                        id="corporate-passes-title"
                        className="text-2xl sm:text-3xl font-bold tracking-wide uppercase"
                        style={{ color: NAVY }}
                    >
                        Passes
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        className="shrink-0 rounded-full p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                            <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="overflow-hidden mx-4 mb-4 sm:mx-6 sm:mb-6 rounded-lg">
                    <div
                        className="grid grid-cols-1 sm:grid-cols-[1.1fr_1fr_auto] gap-3 sm:gap-4 px-5 py-3.5"
                        style={{ backgroundColor: NAVY }}
                    >
                        <span className="text-xs font-bold uppercase tracking-[0.15em]" style={{ color: GOLD }}>
                            Pass
                        </span>
                        <span className="hidden sm:block text-xs font-bold uppercase tracking-[0.15em]" style={{ color: GOLD }}>
                            Price
                        </span>
                        <span className="hidden sm:block w-[148px]" aria-hidden="true" />
                    </div>

                    {corporatePasses.map((pass, index) => {
                        const bg = index % 2 === 0 ? "bg-white" : "bg-slate-50";

                        return (
                            <div
                                key={pass.name}
                                className={`grid grid-cols-1 sm:grid-cols-[1.1fr_1fr_auto] gap-3 sm:gap-4 items-center px-5 py-5 transition-colors hover:bg-[#007CBA]/10 ${bg} border-t border-slate-100`}
                            >
                                <span
                                    className="font-bold text-base sm:text-lg leading-snug"
                                    style={{ color: NAVY }}
                                >
                                    {pass.name}
                                </span>
                                <div className="min-w-0">
                                    <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                                        <span
                                            className="text-xl sm:text-2xl font-bold tracking-tight"
                                            style={{ color: NAVY }}
                                        >
                                            {pass.price}
                                        </span>
                                        <span className="text-sm font-medium text-slate-500">
                                            + 18% GST
                                        </span>
                                    </div>
                                    {pass.note && (
                                        <p className="mt-1 text-xs sm:text-sm text-slate-500 leading-snug">
                                            {pass.note}
                                        </p>
                                    )}
                                </div>
                                <Button
                                    href={pass.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    variant="primary"
                                    size="sm"
                                    className="w-full sm:w-auto justify-center whitespace-nowrap"
                                >
                                    Get your tickets
                                </Button>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

function TicketCard({
    ticket,
    onOpenModal,
}: {
    ticket: TicketProps;
    onOpenModal?: () => void;
}) {
    const isGold = ticket.theme === "gold";
    const accent = isGold ? GOLD : BLUE;

    const maskStyle = {
        maskImage: "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25'%3E%3Cmask id='m'%3E%3Crect width='100%25' height='100%25' fill='white' rx='16'/%3E%3Cellipse cx='0' cy='50%25' rx='16' ry='24' fill='black'/%3E%3Cellipse cx='100%25' cy='50%25' rx='16' ry='24' fill='black'/%3E%3C/mask%3E%3Crect width='100%25' height='100%25' fill='black' mask='url(%23m)'/%3E%3C/svg%3E\")",
        WebkitMaskImage: "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25'%3E%3Cmask id='m'%3E%3Crect width='100%25' height='100%25' fill='white' rx='16'/%3E%3Cellipse cx='0' cy='50%25' rx='16' ry='24' fill='black'/%3E%3Cellipse cx='100%25' cy='50%25' rx='16' ry='24' fill='black'/%3E%3C/mask%3E%3Crect width='100%25' height='100%25' fill='black' mask='url(%23m)'/%3E%3C/svg%3E\")",
    } as React.CSSProperties;

    if (ticket.isComingSoon) {
        return (
            <div className="relative w-full max-w-[450px] filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.03)]">
                <div
                    className="relative flex w-full h-[220px] rounded-2xl border-2 border-dotted border-[#007CBA]/35 bg-slate-50/50 p-1 select-none"
                    style={maskStyle}
                >
                    {/* Left Section */}
                    <div className="flex-1 flex flex-col justify-between pl-8 pr-6 py-7 bg-white/70 rounded-l-xl">
                        <div>
                            <div className="flex items-center gap-2">
                                <span className="w-1 h-5 bg-[#007CBA] rounded-full shrink-0" />
                                <h3 className="font-bold text-slate-800 tracking-wide text-base md:text-lg">
                                    {ticket.title}
                                </h3>
                            </div>
                            <div className="mt-5 border-t border-dotted border-slate-200" />
                        </div>
                        <p className="text-slate-500 text-sm font-medium">
                            Stay tuned for updates
                        </p>
                    </div>

                    {/* Stub Section Divider Line */}
                    <div className="relative border-l border-dotted border-slate-200 h-full flex flex-col justify-between py-2" />

                    {/* Stub Section */}
                    <div className="w-[100px] bg-slate-100/60 rounded-r-xl relative flex flex-col items-center justify-center" />
                </div>

                {/* Outer Left Cutout with dotted border */}
                <div className="absolute left-[-1px] top-1/2 -translate-y-1/2 w-4 h-12 rounded-r-full border-y border-r border-dotted border-[#007CBA]/35 z-10 pointer-events-none" />

                {/* Outer Right Cutout with dotted border */}
                <div className="absolute right-[-1px] top-1/2 -translate-y-1/2 w-4 h-12 rounded-l-full border-y border-l border-dotted border-[#007CBA]/35 z-10 pointer-events-none" />
            </div>
        );
    }

    const cardInner = (
        <div className="relative w-full filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.08)] transition-transform duration-300 group-hover:-translate-y-1">
            <div
                className="relative flex w-full h-[220px] rounded-2xl bg-white"
                style={maskStyle}
            >
                {/* Left Section */}
                <div className="relative flex-1 min-w-0 flex flex-col justify-between pl-8 pr-6 py-7 rounded-l-2xl overflow-hidden">
                    {ticket.image && (
                        <div className="absolute bottom-0 right-0 w-[40%] h-[60%] overflow-hidden">
                            <Image
                                src={ticket.image}
                                alt={ticket.imageAlt ?? ticket.title}
                                fill
                                sizes="180px"
                                className="object-cover object-[center_12%] transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/10 to-transparent" />
                            <div className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-white to-transparent" />
                        </div>
                    )}

                    <div className="relative">
                        <div className="flex items-start gap-2">
                            <span
                                className="w-1 h-5 mt-0.5 rounded-full shrink-0"
                                style={{ backgroundColor: accent }}
                            />
                            <div className="min-w-0">
                                <h3
                                    className={`font-bold text-slate-800 tracking-wide text-base md:text-lg leading-snug ${ticket.subtitle ? "whitespace-nowrap" : "line-clamp-2"}`}
                                >
                                    {ticket.title}
                                </h3>
                                {ticket.subtitle && (
                                    <p className="mt-1 text-xs font-bold uppercase tracking-[0.2em] whitespace-nowrap text-black">
                                        {ticket.subtitle}
                                    </p>
                                )}
                            </div>
                        </div>
                        <div
                            className="mt-4 border-t border-dotted"
                            style={{ borderColor: isGold ? `${GOLD}55` : "#e2e8f0" }}
                        />
                    </div>

                    <div className={`relative ${ticket.image ? "max-w-[64%]" : ""}`}>
                        {ticket.hidePrice ? (
                            <span
                                className="text-base font-semibold tracking-wide"
                                style={{ color: BLUE }}
                            >
                                Select your pass
                            </span>
                        ) : (
                            <>
                                <span className="text-[16px] uppercase tracking-widest text-black font-semibold block mb-1">
                                    PRICE
                                </span>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-lg font-semibold" style={{ color: accent }}>
                                        INR
                                    </span>
                                    <span
                                        className="text-3xl md:text-3xl font-bold tracking-tight"
                                        style={{ color: accent }}
                                    >
                                        {ticket.price?.replace("INR ", "")}
                                    </span>
                                </div>
                                <span className="text-xs text-slate-400 font-medium">
                                    {ticket.inclusions}
                                </span>
                            </>
                        )}
                    </div>
                </div>

                {/* Stub Section Divider Line */}
                <div
                    className="relative border-l border-dotted h-full flex flex-col justify-between py-2"
                    style={{ borderColor: `${accent}59` }}
                />

                {/* Stub Section (Book Now Button Area) */}
                <div
                    className="w-[100px] transition-[background] duration-300 rounded-r-2xl relative flex flex-col items-center justify-center py-4 text-white"
                    style={
                        isGold
                            ? { backgroundImage: GOLD_GRADIENT }
                            : { backgroundColor: BLUE }
                    }
                    onMouseEnter={(e) => {
                        if (isGold) {
                            e.currentTarget.style.backgroundImage = GOLD_GRADIENT_HOVER;
                        } else {
                            e.currentTarget.style.backgroundColor = BLUE_HOVER;
                        }
                    }}
                    onMouseLeave={(e) => {
                        if (isGold) {
                            e.currentTarget.style.backgroundImage = GOLD_GRADIENT;
                        } else {
                            e.currentTarget.style.backgroundColor = BLUE;
                        }
                    }}
                >
                    <div className="flex flex-col items-center justify-center select-none">
                        <span
                            className={`text-xs md:text-sm font-bold tracking-[0.25em] [writing-mode:vertical-lr] rotate-180 uppercase ${
                                isGold ? "text-black" : "text-white/95"
                            }`}
                        >
                            BOOK NOW
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );

    if (ticket.opensModal) {
        return (
            <button
                type="button"
                onClick={onOpenModal}
                className="block w-full max-w-[450px] group outline-none text-left cursor-pointer"
            >
                {cardInner}
            </button>
        );
    }

    return (
        <a
            href={ticket.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full max-w-[450px] group outline-none"
        >
            {cardInner}
        </a>
    );
}

export default function GetYourTicket() {
    const [isCorporateModalOpen, setIsCorporateModalOpen] = useState(false);

    const openModal = useCallback(() => setIsCorporateModalOpen(true), []);
    const closeModal = useCallback(() => setIsCorporateModalOpen(false), []);

    return (
        <div className="w-full max-w-7xl mx-auto px-4 md:px-6">
            {/* Header - Centered */}
            <div className="flex flex-col items-center text-center mb-8 md:mb-16">
                <h2 className="text-[34px] md:text-[64px] leading-[1.05] font-semibold text-black mb-6 tracking-[-0.03em] uppercase animate-hero-rise animation-delay-200">
                    Get Your Ticket
                </h2>
                <p className="text-black text-lg md:text-[21px] max-w-4xl mb-10 font-normal animate-hero-rise animation-delay-300">
                    Select the ticket that&apos;s right for you and join us for an unforgettable experience.
                </p>

                {/* Decent/accent brand line with a dot */}
                <div className="flex items-center gap-2 mt-2">
                    <div className="w-12 h-1 bg-[#007CBA] rounded-full" />
                    <div className="w-1.5 h-1.5 bg-[#007CBA] rounded-full" />
                </div>
            </div>

            {/* Tickets Grid */}
            <div className="flex flex-wrap justify-center gap-6 lg:gap-10 max-w-7xl mx-auto">
                {ticketsData.map((ticket) => (
                    <div
                        key={ticket.title}
                        className="flex w-full justify-center md:w-[calc(50%-0.75rem)] lg:w-[calc(50%-1.25rem)] xl:w-[calc(33.333%-1.667rem)]"
                    >
                        <TicketCard
                            ticket={ticket}
                            onOpenModal={ticket.opensModal ? openModal : undefined}
                        />
                    </div>
                ))}
            </div>

            <CorporatePassesModal
                isOpen={isCorporateModalOpen}
                onClose={closeModal}
            />
        </div>
    );
}
