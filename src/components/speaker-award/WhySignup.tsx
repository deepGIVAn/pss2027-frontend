"use client";

import Image from "next/image";
import WhoApply from "./WhoApply";

const REASONS: { label?: string; sep?: string; text: string }[] = [
  {
    label: "Global Recognition",
    sep: ": ",
    text: "Compete on a platform endorsed by PSAI and Global Speakers Federation reaching over 15,000 professionals worldwide.",
  },
  {
    label: "Credibility",
    sep: " – ",
    text: "Get recognized by PSAI, India's only association aligned with the Global Speakers Federation.",
  },
  {
    label: "Visibility",
    sep: " – ",
    text: "Enhance your personal brand by standing out as a speaker of influence with the credibility of the PSAI platform with your name.",
  },
  {
    label: "Growth & Recognition",
    sep: " – ",
    text: "Learn, evolve and earn titles that build your credibility as a professional speaker.",
  },
  {
    label: "Elite Networking",
    sep: ": ",
    text: "Gain the opportunity to connect with global speakers, leaders and decision-makers.",
  },
  {
    text: "Join a movement of inspiring voices, where growth matters more than competition.",
  },
];

const CARD_LOGO = "/images/logo2.png";

export default function WhySignup() {
  return (
    <section className="relative w-full bg-black-primary py-12 md:py-16 lg:py-24 px-4 md:px-6 overflow-hidden">
      <div className="absolute inset-0 z-0 bg-black-primary">
        <Image
          src="/images/sign_up_bg.png"
          alt=""
          fill
          sizes="100vw"
          className="object-contain object-bottom"
          priority={false}
        />
        <div className="absolute inset-0 bg-black/45" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-8 lg:gap-14 xl:gap-16 items-stretch">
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
                Benefits
              </p>
              <h2 className="text-[26px] sm:text-[28px] md:text-[30px] lg:text-[38px] tracking-tight leading-tight text-black uppercase pr-14 sm:pr-16 md:pr-20">
                Why should you sign up:
              </h2>

              <div className="flex items-center gap-2 mt-3 mb-5 md:mb-6">
                <div className="w-10 h-[3px] bg-[#CEAC44] rounded-full" />
                <div className="w-1.5 h-1.5 bg-[#007CBA] rounded-full" />
              </div>

              <ul className="space-y-4 md:space-y-5 flex-1">
                {REASONS.map((item) => (
                  <li
                    key={item.label ?? item.text}
                    className="flex items-start gap-3"
                  >
                    <span
                      aria-hidden
                      className="mt-1.5 shrink-0 text-[#CEAC44] text-sm leading-none"
                    >
                      ★
                    </span>
                    <p className="text-[15px] sm:text-base leading-[2] text-neutral-700">
                      {item.label ? (
                        <>
                          <span className="font-bold text-black">
                            {item.label}
                          </span>
                          {item.sep}
                        </>
                      ) : null}
                      {item.text}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <WhoApply />
        </div>
      </div>
    </section>
  );
}
