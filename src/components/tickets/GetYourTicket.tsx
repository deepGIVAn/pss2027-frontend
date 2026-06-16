"use client";

import { motion } from "framer-motion";

interface TicketProps {
    title: string;
    price?: string;
    inclusions?: string;
    link?: string;
    isComingSoon?: boolean;
}

const ticketsData: TicketProps[] = [
    {
        title: "PSAI MEMBERS",
        price: "INR 14,999",
        inclusions: "Includes GST",
        link: "https://rzp.io/rzp/Y3eIfnS",
    },
    {
        title: "NON MEMBERS",
        price: "INR 15,999",
        inclusions: "Includes GST",
        link: "https://rzp.io/rzp/tIiGfRLi",
    },
    {
        title: "COMING SOON",
        isComingSoon: true,
    },
];

function TicketCard({ ticket }: { ticket: TicketProps }) {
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

    return (
        <a
            href={ticket.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full max-w-[450px] group outline-none"
        >
            <div className="relative w-full filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.08)] transition-transform duration-300 group-hover:-translate-y-1">
                <div 
                    className="relative flex w-full h-[220px] rounded-2xl bg-white"
                    style={maskStyle}
                >
                    {/* Left Section */}
                    <div className="flex-1 flex flex-col justify-between pl-8 pr-6 py-7 rounded-l-2xl">
                        <div>
                            <div className="flex items-center gap-2">
                                <span className="w-1 h-5 bg-[#007CBA] rounded-full shrink-0" />
                                <h3 className="font-bold text-slate-800 tracking-wide text-base md:text-lg">
                                    {ticket.title}
                                </h3>
                            </div>
                            <div className="mt-5 border-t border-dotted border-slate-200" />
                        </div>

                        <div>
                            <span className="text-[16px] uppercase tracking-widest text-black font-semibold block mb-1">
                                PRICE
                            </span>
                            <div className="flex items-baseline gap-1">
                                <span className="text-lg font-semibold text-[#007CBA]">INR</span>
                                <span className="text-3xl md:text-3xl font-bold text-[#007CBA] tracking-tight">
                                    {ticket.price?.replace("INR ", "")}
                                </span>
                            </div>
                            <span className="text-xs text-slate-400 font-medium">
                                {ticket.inclusions}
                            </span>
                        </div>
                    </div>

                    {/* Stub Section Divider Line */}
                    <div className="relative border-l border-dotted border-[#007CBA]/35 h-full flex flex-col justify-between py-2" />

                    {/* Stub Section (Book Now Button Area) */}
                    <div className="w-[100px] bg-[#007CBA] group-hover:bg-[#006699] transition-colors duration-300 rounded-r-2xl relative flex flex-col items-center justify-center py-4 text-white">
                        {/* Book Now Vertical Text */}
                        <div className="flex flex-col items-center justify-center select-none">
                            <span className="text-xs md:text-sm font-bold tracking-[0.25em] [writing-mode:vertical-lr] rotate-180 uppercase text-white/95">
                                BOOK NOW
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </a>
    );
}

export default function GetYourTicket() {
    return (
        <section className="relative w-full min-h-screen bg-white py-16 overflow-hidden">
            {/* Background visual element */}
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#80808006_1px,transparent_1px),linear-gradient(to_bottom,#80808006_1px,transparent_1px)] bg-[size:24px_24px]" />

            <div className="max-w-7xl mx-auto px-4 md:px-6">
                {/* Header - Centered */}
                <div className="flex flex-col items-center text-center mb-8 md:mb-16">
                    <h2 className="text-[32px] md:text-5xl font-extrabold text-[#0A0B11] tracking-tight uppercase mb-4text-[34px] md:text-[64px] leading-[1.05] font-semibold text-black mb-6 tracking-[-0.03em] uppercase animate-hero-rise animation-delay-200">
                        Get Your Ticket
                    </h2>
                    <p className="text-black text-lg md:text-[21px] max-w-4xl mb-10 font-normal animate-hero-rise animation-delay-300">
                        Select the ticket that's right for you and join us for an unforgettable experience.
                    </p>

                    {/* Decent/accent brand line with a dot */}
                    <div className="flex items-center gap-2 mt-2">
                        <div className="w-12 h-1 bg-[#007CBA] rounded-full" />
                        <div className="w-1.5 h-1.5 bg-[#007CBA] rounded-full" />
                    </div>
                </div>

                {/* Tickets Grid */}
                <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-12 max-w-7xl mx-auto">
                    {ticketsData.map((ticket, index) => (
                        <TicketCard key={index} ticket={ticket} />
                    ))}
                </div>
            </div>
        </section>
    );
}
