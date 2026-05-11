"use client";

import Image from "next/image";

function SectionPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-black/10 px-4 py-2 text-xs font-semibold text-black/90">
      {children}
    </span>
  );
}

export default function WhattoExpect() {
  return (
    <section id="about" className="w-full bg-white text-black">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-30 items-stretch">
          <div className="max-w-2xl">
            <SectionPill>About the Summit</SectionPill>

            <h2 className="mt-6 text-xl md:text-5xl font-regular leading-[58px] tracking-tight text-black">
              WHERE INDIA&apos;S SPEAKING INDUSTRY CONVERGES
            </h2>

            <p className="mt-6 text-sm leading-6 text-black/90">
              The Professional Speakers Summit is India&apos;s most significant
              gathering for <b>professional speakers, trainers, coaches, and thought
              leaders</b>. Since its inception in 2023, PSS has grown from a modest
              gathering into the definitive platform where speaking careers are
              accelerated and corporate speaking engagements are born.
            </p>

            <p className="mt-6 text-sm leading-6 text-black/90">
              Each edition brings together India&apos;s finest voices with global
              speaker experts for two days of transformative keynotes, hands-on
              masterclasses, panel conversations, and unparalleled networking.
            </p>

            <div className="mt-6 flex flex-wrap items-end gap-x-12 gap-y-6">
              <div>
                <p className="text-2xl md:text-3xl font-light tracking-tight text-black">
                  5<span className="align-middle text-lg md:text-xl">th</span>
                </p>
                <p className="mt-1 text-xs text-black/45">Edition</p>
              </div>

              <div>
                <p className="text-2xl md:text-3xl font-light tracking-tight text-black">
                  15+
                </p>
                <p className="mt-1 text-xs text-black/45">Global Experts</p>
              </div>

              <div>
                <p className="text-2xl md:text-3xl font-light tracking-tight text-black">
                  500+
                </p>
                <p className="mt-1 text-xs text-black/45">Delegates</p>
              </div>
            </div>
          </div>

          <div className="w-full">
            <div className="relative aspect-[16/9] lg:aspect-auto lg:h-full w-full overflow-hidden rounded-[15px] bg-black/5">
              <video
                className="absolute inset-0 h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Summit highlights — where India's speaking industry converges"
              >
                <source
                  src="/videos/where-india-speaking-industry-converges.mp4"
                  type="video/mp4"
                />
              </video>
            </div>
          </div>
        </div>

        <div className="mt-28 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-30 items-stretch">
          <div className="order-2 lg:order-1 w-full">
            <div className="relative aspect-[16/9] lg:aspect-auto lg:h-full w-full overflow-hidden rounded-[15px] bg-black/5">
              <Image
                src="/images/2nd-section.avif"
                alt="Summit audience"
                fill
                sizes="(max-width: 1024px) 92vw, 720px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2 max-w-2xl lg:ml-auto text-center lg:text-left">
            <div className="flex justify-center lg:justify-end">
              <SectionPill>The Organising Body</SectionPill>
            </div>

            <h3 className="mt-6 text-xl md:text-5xl font-regular leading-[58px] tracking-tight text-black text-end">
              THE VOICE OF PROFESSIONAL SPEAKING IN INDIA
            </h3>

            <p className="mt-6 text-sm leading-7 text-black/90 text-end">
              The Professional Speakers Association of India (PSAI) is the
              national body representing professional speakers across the
              country. Our mission is simple: elevate the speaking profession in
              India to global standards.
            </p>

            <p className="mt-6 text-sm leading-7 text-black/90 text-end">
              We do this by creating platforms like PSS, fostering a community
              of practice, setting ethical standards, and connecting our members
              with corporate opportunities. When a company in India needs a
              voice that delivers, PSAI is where they look first.
            </p>

            <div className="mt-10 flex justify-center lg:justify-end">
              <a
                href="#inquiry"
                className="inline-flex items-center gap-5 text-sm font-medium text-[var(--blue-primary)] hover:brightness-110 transition"
              >
                <span>Join the PSAI community</span>
                <span className="h-px w-8 bg-[var(--blue-primary)]/80" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
