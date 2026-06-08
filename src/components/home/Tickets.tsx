"use client";

import Image from "next/image";
import Button from "../common/Button";

type Ticket = {
  title: string;
  price: string;
  inclusions: string;
  link: string;
};

const tickets: Ticket[] = [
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

        <h3 className="shrink-0 text-[22px] md:text-2xl font-semibold leading-snug text-black md:min-h-[3rem]">
          {ticket.title}
        </h3>
        <div className="my-5 shrink-0 border-t border-dotted border-black/20" />

        <p className="shrink-0 text-[18px] font-semibold tracking-wide text-black">
          {ticket.price}
        </p>

        <p className="mt-1 shrink-0 text-[10px] leading-4 text-black/90">
          {ticket.inclusions}
        </p>

        <a
          href={ticket.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 block w-full shrink-0"
        >
          <Button
            type="button"
            variant="primary"
            size="md"
            fullWidth
            className="py-2.5 text-[13px]"
          >
            Book Now
          </Button>
        </a>
      </div>
    </div>
  );
}

export default function Tickets() {
  return (
    <section id="tickets" className="w-full bg-black-primary text-white">
      <div className="mx-auto w-full max-w-[1440px] px-4 md:px-6 py-12 md:py-32">
        <div className="text-center">
          <p className="heading-1">
            GET YOUR TICKET
          </p>
          {/* <p className="mt-4 text-sm text-white/80">
            100+ people have already applied. Seats are limited by design — PSS works because the room is curated.
          </p> */}
        </div>

        <div className="mt-14 max-w-[620px] mx-auto grid w-full grid-cols-2 justify-items-center gap-2 md:justify-items-stretch">
          {tickets.map((t) => (
            <TicketCard key={t.title} ticket={t} />
          ))}
        </div>

        <div className="mt-14 text-center">
          <p className="text-[16px] tracking-[0.28em] text-white">
            ACCEPTED PAYMENT METHODS
          </p>

          <div className="mt-6 flex items-center justify-center gap-4 md:gap-10 text-white/60">
            <div className="flex items-center gap-3">
              <Image src="/svgs/card.svg" alt="" width={50} height={50} />
              <div className="text-left">
                <p className="text-[14px] md:text-[16px] text-white/70">Credit Card</p>
                <p className="text-[10px] md:text-[14px] text-white/35">
                  VISA, Mastercard, AMEX
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Image src="/svgs/upi.svg" alt="" width={50} height={50} />
              <div className="text-left">
                <p className="text-[14px] md:text-[16px] text-white/70">UPI</p>
                <p className="text-[10px] md:text-[14px] text-white/35">Pay with Razorpay</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
