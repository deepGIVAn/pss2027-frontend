"use client";

import Image from "next/image";

const WHO_CAN_APPLY = [
  "Corporate leaders or professionals",
  "Coaches, consultants, educators, trainers",
  "Social changemakers, entrepreneurs, founders",
  "Public speaking enthusiasts, Toastmasters and aspiring professional speakers",
  "If your voice creates ripples of impact, this is your stage. Only one thing matters: your ability to move minds and hearts.",
] as const;

const CARD_LOGO = "/images/logo2.png";

export default function WhoApply() {
  return (
    <article className="relative h-full overflow-hidden rounded-2xl md:rounded-[1.35rem] bg-white border border-[#E3C770]/40 border-l-[5px] border-l-[#CEAC44] shadow-[0_16px_40px_rgba(10,11,17,0.12)] flex flex-col">
      <div className="absolute top-4 right-4 sm:top-5 sm:right-5 z-0 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 pointer-events-none opacity-20">
        <Image
          src={CARD_LOGO}
          alt=""
          fill
          sizes="96px"
          className="object-contain object-right object-top"
        />
      </div>

      <div className="relative z-10 p-6 sm:p-7 md:p-8 lg:p-9 flex flex-col h-full">
        <p className="text-[12px] sm:text-[14px] uppercase text-[#007CBA] mb-2">
          Eligibility
        </p>
        <h2 className="text-[26px] sm:text-[28px] md:text-[30px] lg:text-[38px] tracking-tight leading-tight text-black uppercase pr-14 sm:pr-16 md:pr-20">
          Who can apply?
        </h2>

        <div className="flex items-center gap-2 mt-3 mb-5 md:mb-6">
          <div className="w-10 h-[3px] bg-[#CEAC44] rounded-full" />
          <div className="w-1.5 h-1.5 bg-[#007CBA] rounded-full" />
        </div>

        <ul className="space-y-4 md:space-y-5 flex-1">
          {WHO_CAN_APPLY.map((item) => {
            const highlight = "your ability to move minds and hearts.";
            const hasHighlight = item.includes(highlight);

            return (
              <li key={item} className="flex items-start gap-3">
                <span
                  aria-hidden
                  className="mt-1.5 shrink-0 text-[#CEAC44] text-sm leading-none"
                >
                  ★
                </span>
                <p className="text-[15px] sm:text-base leading-[2] text-neutral-700">
                  {hasHighlight ? (
                    <>
                      {item.slice(0, item.indexOf(highlight))}
                      <strong className="font-semibold text-neutral-900">
                        {highlight}
                      </strong>
                    </>
                  ) : (
                    item
                  )}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </article>
  );
}
