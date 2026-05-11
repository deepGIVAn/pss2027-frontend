'use client';

import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { IconQuote } from '@tabler/icons-react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

const QUOTE_PREVIEW_LEN = 120;

const testimonials = [
  {
    id: 1,
    quote:
      'You live in two worlds simultaneously - the inner and the outer – and your inner world drives your outer world',
    name: 'Sandeep Amar Guppta',
    designation: 'Conscious Profitability Architect',
    image: '/images/sandeep.webp',
  },
  {
    id: 2,
    quote:
      "The stage is not a place to perform. It's a place to transform. Every talk should leave the audience different from who they were when they walked in.",
    name: 'Brigadier Sushil Bhasin',
    designation: 'Leadership & Team Building Facilitator',
    image: '/images/brigadier.webp',
  },
  {
    id: 3,
    quote:
      'The first 90 seconds decide everything. Open with energy, not biography. Your credentials mean nothing if you lose them in the first minute.',
    name: 'Radhika Bali',
    designation: 'Consultant and Soft Skills Trainer\u00a0',
    image: '/images/radhika.webp',
  },
  {
    id: 4,
    quote:
      "Your signature story is your most valuable asset. Not your slides. Not your data. The story that only you can tell — that's what gets you rebooked.",
    name: 'DR. Arunaagiri',
    designation: 'Sales Success Mentor',
    image: '/images/arunaagiri.webp',
  },
  {
    id: 5,
    quote:
      'The best speakers I know are the best listeners. They research their audience obsessively. Every great talk begins in the homework.',
    name: 'Mithyll Dave',
    designation: 'Brand Alchemist',
    image: '/images/dave.webp',
  },
] as const;

type Testimonial = (typeof testimonials)[number];

const testimonialRows: Array<Testimonial & { preview: string }> = testimonials.map((t) => ({
  ...t,
  preview:
    t.quote.length > QUOTE_PREVIEW_LEN
      ? `${t.quote.slice(0, QUOTE_PREVIEW_LEN)}…`
      : t.quote,
}));

/** Stable reference for Swiper (avoids needless internal re-inits). */
const wisdomSwiperModules = [Autoplay, Pagination];

const AUTOPLAY = { delay: 5000, disableOnInteraction: false } as const;

const MOTION_VIEWPORT = { once: true, margin: '-48px 0px' as const };

const CARD_MOTION_TRANSITION = { duration: 0.2, ease: [0.22, 1, 0.36, 1] as const };

const SWIPER_BREAKPOINTS = {
  640: { spaceBetween: 18 },
  768: { spaceBetween: 24 },
  1024: { spaceBetween: 28 },
  1280: { spaceBetween: 32 },
} as const;

const CARD_IMAGE_SIZES =
  '(max-width: 640px) 50vw, (max-width: 1024px) 40vw, (max-width: 1536px) 34vw, 520px';

type WisdomSlideCardProps = {
  item: (typeof testimonialRows)[number];
  isActive: boolean;
};

const WisdomSlideCard = memo(function WisdomSlideCard({ item, isActive }: WisdomSlideCardProps) {
  return (
    <motion.div
      animate={{
        height: isActive ? 440 : 292,
        scale: isActive ? 1.05 : 0.94,
        zIndex: isActive ? 10 : 1,
      }}
      transition={CARD_MOTION_TRANSITION}
      className={`relative w-full transition-all duration-500 ${
        isActive
          ? 'rounded-none border border-white/20 shadow-[0_30px_60px_rgba(0,0,0,0.8)] bg-[#212121A6] max-h-[300px] p-1'
          : 'border border-white/10 bg-white/5 max-h-[240px]'
      }`}
    >
      {!isActive && (
        <div className='absolute -top-4 left-6 z-[5]'>
          <Image src="/svgs/quote.svg" alt="" width={40} height={40} aria-hidden className='opacity-100 ' />
        </div>
      )}
      <div className={`relative h-full w-full rounded-[15px] overflow-hidden ${isActive ? 'rounded-none' : 'rounded-[15px]'}`}>
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center bg-white p-8 text-center transition-opacity duration-700 ${
            isActive ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
          aria-hidden={isActive}
        >
          <p className="px-2 text-sm font-medium leading-relaxed text-[#020617] md:text-base">
            &ldquo;{item.preview}&rdquo;
          </p>
        </div>

        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            isActive ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden={!isActive}
        >
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes={CARD_IMAGE_SIZES}
            className="object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,1)_0%,rgba(0,0,0,0.91)_20%,rgba(0,0,0,0.7)_40%,rgba(0,0,0,0)_100%)]" />
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-end p-4 text-center md:p-6">
            <p className="mb-4 max-w-[96%] text-sm font-light text-white">"{item.quote}"</p>
            <div className="space-y-1">
              <h4 className="text-lg font-semibold tracking-wide text-white md:text-xl">{item.name}</h4>
              <p className="text-[10px] font-normal tracking-[0.1em] text-[#FFFFFFD6] opacity-80">
                {item.designation}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
});

function WisdomSection() {
  return (
    <section
      className="relative z-[8] w-full overflow-visible bg-black-primary pb-10"
      aria-labelledby="wisdom-heading"
    >
      {/* Umbrella Curve Top */}
      <div className="absolute top-0 left-1/2 w-[140%] -translate-x-1/2 -translate-y-[99%] pointer-events-none overflow-hidden leading-[0]">
        <svg
          viewBox="0 0 1440 120"
          className="w-full h-[60px] md:h-[140px] fill-black-primary"
          preserveAspectRatio="none"
        >
          <path d="M0,120 C480,0 960,0 1440,120 Z" />
        </svg>
      </div>

      <div className="container relative z-10 mx-auto flex flex-col items-center px-4">
        <Image
          src="/svgs/quote.svg"
          alt=""
          width={80}
          height={80}
          aria-hidden
          className="relative z-10 transition-transform duration-500 group-hover:scale-110 opacity-30 mb-8"
        />

        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          viewport={MOTION_VIEWPORT}
          className="mb-6 text-[10px] font-normal text-[#E3C770] md:text-xs"
        >
          Speaker Insights
        </motion.span>

        <motion.h2
          id="wisdom-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={MOTION_VIEWPORT}
          className="mb-6 max-w-7xl text-center text-2xl font-light leading-[1.2] text-white"
        >
          Wisdom from those who&apos;ve stood where you want to be
        </motion.h2>
      </div>

      <div className="relative z-10 mx-auto mt-10 w-full max-w-[1440px] overflow-visible px-6">
        <Swiper
          modules={wisdomSwiperModules}
          slidesPerView={2.3}
          centeredSlides
          loop
          speed={500}
          spaceBetween={12}
          autoplay={AUTOPLAY}
          pagination={{
            clickable: true,
            bulletClass:
              'swiper-pagination-bullet !h-2 !w-2 !rounded-full !bg-white/30 !transition-all !duration-500',
            bulletActiveClass: '!w-8 !bg-white',
          }}
          breakpoints={SWIPER_BREAKPOINTS}
          className="wisdom-swiper !px-3 !pb-36 sm:!px-8 md:!px-14"
        >
          {testimonialRows.map((item) => (
            <SwiperSlide
              key={item.id}
              className="!box-border !flex !items-center !justify-center min-h-[340px]"
            >
              {({ isActive }) => <WisdomSlideCard item={item} isActive={isActive} />}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style jsx global>{`
        .wisdom-swiper,
        .wisdom-swiper.swiper,
        .wisdom-swiper .swiper-wrapper {
          overflow: visible !important;
        }
        .wisdom-swiper .swiper-slide {
          overflow: visible !important;
        }
        .wisdom-swiper .swiper-pagination {
          bottom: 100px !important;
        }
        .wisdom-swiper .swiper-pagination-bullet {
          background: rgba(255, 255, 255, 0.3) !important;
          opacity: 1 !important;
          width: 8px !important;
          height: 8px !important;
          margin: 0 6px !important;
        }
        .wisdom-swiper .swiper-pagination-bullet-active {
          background: #ffffff !important;
          transform: scale(1.1);
        }
      `}</style>
    </section>
  );
}

export default memo(WisdomSection);
