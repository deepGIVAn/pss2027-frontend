"use client";

import Image from "next/image";

type Ticket = {
  title: string;
  description: string;
  price: string;
  inclusions: string;
};

const tickets: Ticket[] = [
  {
    title: "PSAI MEMBERS ONLY",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad mini",
    price: "INR 17,999",
    inclusions: "Inclusive of Summit ticket, gala dinner and taxes",
  },
  {
    title: "GSF ASSOCIATE MEMBERS ONLY",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad mini",
    price: "INR 17,999",
    inclusions: "Inclusive of Summit ticket, gala dinner and taxes",
  },
  {
    title: "NON MEMBERS",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad mini",
    price: "INR 17,999",
    inclusions: "Inclusive of Summit ticket, gala dinner and taxes",
  },
];

function TicketCard({ ticket }: { ticket: Ticket }) {
  return (
    <div className="relative mx-auto flex h-full w-full max-w-[290px] flex-col">
      <Image
        src="/svgs/card.svg"
        alt=""
        width={420}
        height={520}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-100"
      />

      <div className="relative flex min-h-0 flex-1 flex-col rounded-[4px] bg-white px-5 pt-7 pb-6 shadow-[0_22px_60px_rgba(0,0,0,0.45)]">
        <div className="absolute left-1/2 top-0 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black-primary" />
        <div className="absolute left-1/2 bottom-0 h-9 w-9 -translate-x-1/2 translate-y-1/2 rounded-full bg-black-primary" />

        <h3 className="shrink-0 text-2xl font-semibold leading-snug text-black md:min-h-[4.5rem]">
          {ticket.title}
        </h3>
        <div className="mt-3 min-h-0 flex-1">
          <p className="text-[11px] leading-5 text-black/90 line-clamp-6">
            {ticket.description}
          </p>
        </div>
        <div className="my-5 shrink-0 border-t border-dotted border-black/20" />

        <p className="shrink-0 text-[18px] font-semibold tracking-wide text-black">
          {ticket.price}
        </p>

        <p className="mt-1 shrink-0 text-[10px] leading-4 text-black/90">
          {ticket.inclusions}
        </p>

        <button
          type="button"
          className="mt-6 w-full shrink-0 rounded-full bg-[var(--blue-primary)] py-2.5 text-[11px] font-medium text-white transition hover:bg-[var(--blue-primary)]"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}

export default function Tickets() {
  return (
    <section id="tickets" className="w-full bg-black-primary text-white">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-20 md:py-28">
        <div className="text-center">
          <p className="text-xl md:text-5xl font-regular leading-[58px] tracking-tight">
            GET YOUR TICKET
          </p>
          <p className="mt-4 text-sm text-white/80">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor
            <br />
            Lorem ipsum dolor sit amet,
          </p>
        </div>

        <div className="mt-14 max-w-[940px] mx-auto grid w-full grid-cols-1 justify-items-center gap-7 md:grid-cols-3 md:gap-2 md:justify-items-stretch">
          {tickets.map((t) => (
            <TicketCard key={t.title} ticket={t} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-[18px] text-white/60">Included with onsite ticket</p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-[14px] text-white">
            <span>Materials &amp; Recordings</span>
            <span>Hatch Welcome Kit</span>
            <span>Food &amp; Drinks</span>
            <span>Certificate of Attendance</span>
          </div>
        </div>

        <div className="mt-14 text-center">
          <p className="text-[16px] tracking-[0.28em] text-white">
            ACCEPTED PAYMENT METHODS
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-10 text-white/60">
            <div className="flex items-center gap-3">
              <Image src="/svgs/card.svg" alt="" width={50} height={50} />
              <div className="text-left">
                <p className="text-[16px] text-white/70">Credit Card</p>
                <p className="text-[14px] text-white/35">
                  VISA, Mastercard, AMEX
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Image src="/svgs/upi.svg" alt="" width={50} height={50} />
              <div className="text-left">
                <p className="text-[16px] text-white/70">UPI</p>
                <p className="text-[14px] text-white/35">Pay with Razorpay</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
