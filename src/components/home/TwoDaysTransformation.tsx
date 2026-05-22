"use client";

import { motion } from "framer-motion";

export default function TwoDaysTransformation() {
  const day1 = [
    { time: "08:00", title: "Registration & Welcome Coffee", tag: "SOCIAL" },
    { time: "09:30", title: "Opening Keynote: The Future of Professional Speaking", tag: "KEYNOTE" },
    { time: "10:30", title: "Breakout Masterclass Session 1", tag: "WORKSHOP" },
    { time: "12:30", title: "Networking Lunch", tag: "SOCIAL" },
    { time: "14:00", title: "Panel: Building a Global Speaking Career", tag: "PANEL" },
    { time: "15:30", title: "Industry Insights: Corporate Speaking Trends", tag: "INSIGHT" },
    { time: "17:00", title: "Book Launch & Author Meet", tag: "SOCIAL" },
    { time: "18:30", title: "Welcome Reception", tag: "SOCIAL" },
  ];

  const day2 = [
    { time: "08:00", title: "Morning Yoga & Networking", tag: "SOCIAL" },
    { time: "09:30", title: "Keynote: The Art of Commanding the Stage", tag: "KEYNOTE" },
    { time: "10:30", title: "Breakout Masterclass Session 2", tag: "WORKSHOP" },
    { time: "12:30", title: "Gala Lunch", tag: "SOCIAL" },
    { time: "14:00", title: "Awards Ceremony: Speaker of the Year", tag: "HIGHLIGHT" },
    { time: "15:30", title: "Panel: AI & The Future of Keynotes", tag: "PANEL" },
    { time: "17:00", title: "Closing Keynote: Leave Them Changed", tag: "KEYNOTE" },
    { time: "18:30", title: "Afterparty & Celebrations", tag: "HIGHLIGHT" },
  ];

  const tagClass = (tag: string) => {
    switch (tag) {
      case "KEYNOTE":
        return "bg-blue-50 text-blue-600 border-blue-100";
      case "WORKSHOP":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case "PANEL":
        return "bg-violet-50 text-violet-700 border-violet-100";
      case "INSIGHT":
        return "bg-amber-50 text-amber-700 border-amber-100";
      case "HIGHLIGHT":
        return "bg-rose-50 text-rose-700 border-rose-100";
      default:
        return "bg-black/5 text-black/60 border-black/10";
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section id="programme" className="w-full bg-[#F6F6F6] py-12 md:py-20 px-4 md:px-16">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="mx-auto w-full bg-black-primary rounded-[24px] md:rounded-[40px] px-6 py-12 md:px-16 md:py-20 text-white relative overflow-hidden shadow-xl"
      >

        {/* Header Section */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 md:mb-16 relative z-10">
          <h2 className="text-xl md:text-5xl font-regular leading-[58px] tracking-tight uppercase">
            Two Days.
            <br />
            One Transformation.
          </h2>
          <div className="mt-6">
            <p className=" text-sm leading-6 text-white max-w-2xl mx-auto">
              A carefully curated two-day journey designed to level up every
              aspect of your speaking career.
            </p>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch relative z-10">
          {/* Left Card - Day 1 */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="bg-white rounded-[24px] md:rounded-[24px] p-8 md:p-10 flex flex-col justify-between border border-black/5 shadow-[0_20px_50px_rgba(0,0,0,0.15)] hover:border-black/10 hover:shadow-[0_25px_60px_rgba(0,0,0,0.25)] transition-all duration-300 relative overflow-hidden"
          >
            {/* Top background image */}
            <div
              className="absolute top-0 inset-x-0 h-[140px] bg-cover bg-center pointer-events-none opacity-45"
              style={{
                backgroundImage: "url('/images/pss_bg_card.jpeg')",
                maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)",
                WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)"
              }}
            />
            <div className="relative z-10">

              {/* Day Label & Date */}
              <span className="text-[11px] md:text-xs tracking-[0.25em] font-bold text-black/50 uppercase">
                DAY 1
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-black-primary leading-snug tracking-tight mt-1">
                January 9, 2027
              </h3>

              {/* Divider */}
              <div className="border-t border-black/10 my-6"></div>

              {/* Schedule List */}
              <div className="flex flex-col gap-4">
                {day1.map((item) => (
                  <div key={`${item.time}-${item.title}`} className="flex items-start gap-4 py-2 border-b border-black/5 last:border-b-0 last:pb-0">
                    {/* Time block */}
                    <div className="flex items-center gap-1.5 shrink-0 w-[70px] text-black/70">
                      <svg className="w-3.5 h-3.5 text-black/45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <circle cx="12" cy="12" r="10" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
                      </svg>
                      <span className="text-[13px] font-semibold tabular-nums">{item.time}</span>
                    </div>
                    {/* Title */}
                    <span className="flex-1 text-[13px] md:text-[14px] text-black/85 leading-relaxed font-normal">
                      {item.title}
                    </span>
                    {/* Tag */}
                    <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[9px] font-semibold tracking-wider ${tagClass(item.tag)}`}>
                      {item.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Card - Day 2 */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className="bg-white rounded-[24px] md:rounded-[24px] p-8 md:p-10 flex flex-col justify-between border border-black/5 shadow-[0_20px_50px_rgba(0,0,0,0.15)] hover:border-black/10 hover:shadow-[0_25px_60px_rgba(0,0,0,0.25)] transition-all duration-300 relative overflow-hidden"
          >
            {/* Top background image */}
            <div
              className="absolute top-0 inset-x-0 h-[140px] bg-cover bg-center pointer-events-none opacity-45"
              style={{
                backgroundImage: "url('/images/pss_bg_card.jpeg')",
                maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)",
                WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)"
              }}
            />
            <div className="relative z-10">

              {/* Day Label & Date */}
              <span className="text-[11px] md:text-xs tracking-[0.25em] font-bold text-black/50 uppercase">
                DAY 2
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-black-primary leading-snug tracking-tight mt-1">
                January 10, 2027
              </h3>

              {/* Divider */}
              <div className="border-t border-black/10 my-6"></div>

              {/* Schedule List */}
              <div className="flex flex-col gap-4">
                {day2.map((item) => (
                  <div key={`${item.time}-${item.title}`} className="flex items-start gap-4 py-2 border-b border-black/5 last:border-b-0 last:pb-0">
                    {/* Time block */}
                    <div className="flex items-center gap-1.5 shrink-0 w-[70px] text-black/70">
                      <svg className="w-3.5 h-3.5 text-black/45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <circle cx="12" cy="12" r="10" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
                      </svg>
                      <span className="text-[13px] font-semibold tabular-nums">{item.time}</span>
                    </div>
                    {/* Title */}
                    <span className="flex-1 text-[13px] md:text-[14px] text-black/85 leading-relaxed font-normal">
                      {item.title}
                    </span>
                    {/* Tag */}
                    <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[9px] font-semibold tracking-wider ${tagClass(item.tag)}`}>
                      {item.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

      </motion.div>
    </section>
  );
}

