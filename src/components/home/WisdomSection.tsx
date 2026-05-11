'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { IconQuote, IconArrowRight, IconArrowLeft } from '@tabler/icons-react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const testimonials = [
  {
    id: 1,
    quote: "You live in two worlds simultaneously - the inner and the outer – and your inner world drives your outer world",
    name: "Sandeep Amar Guppta",
    designation: "Conscious Profitability Architect",
    image: "/images/sandeep.webp",
  },
  {
    id: 2,
    quote: "The stage is not a place to perform. It's a place to transform. Every talk should leave the audience different from who they were when they walked in.",
    name: "Brigadier Sushil Bhasin",
    designation: "Leadership & Team Building Facilitator",
    image: "/images/brigadier.webp",
  },
  {
    id: 3,
    quote: "The first 90 seconds decide everything. Open with energy, not biography. Your credentials mean nothing if you lose them in the first minute.",
    name: "Radhika Bali",
    designation: "Consultant and Soft Skills Trainer ",
    image: "/images/radhika.webp",
  },
  {
    id: 4,
    quote: "Your signature story is your most valuable asset. Not your slides. Not your data. The story that only you can tell — that's what gets you rebooked.",
    name: "DR. Arunaagiri",
    designation: "Sales Success Mentor",
    image: "/images/arunaagiri.webp",
  },
  {
    id: 5,
    quote: "The best speakers I know are the best listeners. They research their audience obsessively. Every great talk begins in the homework.",
    name: "Mithyll dave",
    designation: "Brand Alchemist",
    image: "/images/dave.webp",
  }
];

const WisdomSection = () => {
  return (
    <section className="relative w-full bg-[#0A0B11] overflow-hidden py-32">
      {/* Top Curved Edge (Eclipse Arc) */}
      <div className="absolute top-[-1px] left-0 w-full overflow-hidden leading-[0]">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative block w-full h-[100px] md:h-[150px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0V120C240 40 480 0 720 0C960 0 1200 40 1440 120V0H0Z"
            fill="white"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center">
        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.2)] relative group overflow-hidden">
            <div className="absolute inset-0 bg-blue-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <Image
              src="/svgs/insight.svg"
              alt="Insight Icon"
              width={40}
              height={40}
              className="relative z-10 transition-transform duration-500 group-hover:scale-110"
            />
          </div>
        </motion.div>

        {/* Subtitle */}
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="text-gray-400 text-[10px] md:text-xs font-semibold tracking-[0.4em] uppercase mb-6"
        >
          Speaker Insights
        </motion.span>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="text-white text-2xl md:text-4xl font-light text-center max-w-7xl mb-6 leading-[1.2] tracking-tight"
        >
          Wisdom from those who've stood where you want to be
        </motion.h2>
      </div>

      {/* Full Width Swiper Carousel */}
      <div className="w-full relative z-10 mt-10">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={30}
          slidesPerView={1.2}
          centeredSlides={true}
          loop={true}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
            bulletClass: 'swiper-pagination-bullet !bg-white/30 !w-2 !h-2 !rounded-full !transition-all !duration-500',
            bulletActiveClass: '!bg-white !w-8',
          }}
          navigation={{
            prevEl: '.wisdom-prev',
            nextEl: '.wisdom-next',
          }}
          breakpoints={{
            640: {
              slidesPerView: 1.8,
              spaceBetween: 40,
            },
            1024: {
              slidesPerView: 2.5,
              spaceBetween: 50,
            },
            1280: {
              slidesPerView: 3,
              spaceBetween: 60,
            },
          }}
          className="wisdom-swiper !pb-40 !px-4 md:!px-20"
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id} className="!flex !items-center !justify-center !h-[500px]">
              {({ isActive }) => (
                <motion.div
                  animate={{
                    height: isActive ? 420 : 300,
                    scale: isActive ? 1.05 : 0.95,
                    zIndex: isActive ? 10 : 1,
                  }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative w-full overflow-hidden transition-all duration-500 ${isActive
                      ? 'rounded-none border-[1px] border-white/20 shadow-[0_30px_60px_rgba(0,0,0,0.8)] bg-[#212121A6] p-1'
                      : 'rounded-[24px] border border-white/10 bg-white/5'
                    }`}
                >
                  <div className={`relative w-full h-full ${isActive ? 'rounded-none' : 'rounded-[24px]'}`}>
                    {/* Default State - White Card (Inactive) */}
                    <div className={`absolute inset-0 bg-white transition-opacity duration-700 p-8 flex flex-col justify-center items-center text-center ${isActive ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                      {/* Quote Icon at Top Left */}
                      <div className="absolute top-4 left-4 text-[#E3C770]">
                        <IconQuote size={42} fill="currentColor" stroke={2} style={{ overflow: 'visible' }} />
                      </div>

                      <p className="text-[#020617] text-sm md:text-base font-medium leading-relaxed px-2">
                        "{item.quote.length > 120 ? item.quote.substring(0, 120) + '...' : item.quote}"
                      </p>
                    </div>

                    {/* Active State - Image Background */}
                    <div className={`absolute inset-0 transition-opacity duration-700 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                      {/* Overlays */}
                      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,1)_0%,rgba(0,0,0,0.91)_20%,rgba(0,0,0,0.7)_40%,rgba(0,0,0,0)_100%)]" />

                      {/* Content */}
                      <div className="absolute inset-0 p-8 md:p-10 flex flex-col items-center justify-end text-center z-10">
                        <p className="text-white text-sm md:text-[17px] font-light leading-relaxed mb-8 max-w-[90%] opacity-90">
                          {item.quote}
                        </p>



                        <div className="space-y-1">
                          <h4 className="text-white font-bold text-xl md:text-2xl tracking-wide">
                            {item.name}
                          </h4>
                          <p className="text-[#FFFFFFD6] text-[10px] md:text-xs uppercase tracking-[0.3em] font-semibold opacity-80">
                            {item.designation}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style jsx global>{`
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
};

export default WisdomSection;



