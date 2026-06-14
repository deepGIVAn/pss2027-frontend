'use client';

import React, { memo, useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const VIMEO_SRC =
  "https://player.vimeo.com/video/1200829690?badge=0&autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0&api=1";

function WisdomSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [loadIframe, setLoadIframe] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<any>(null);
  const borderRef = useRef<HTMLDivElement>(null);
  const [spinActive, setSpinActive] = useState(false);

  useEffect(() => {
    const el = borderRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setSpinActive(entry?.isIntersecting ?? false),
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!loadIframe || !iframeRef.current) return;

    let activePlayer: any = null;
    let cancelled = false;

    import("@vimeo/player").then(({ default: Player }) => {
      if (cancelled || !iframeRef.current) return;
      const player = new Player(iframeRef.current);
      playerRef.current = player;
      activePlayer = player;
      player.on("ended", () => {
        setIsPlaying(false);
        player.unload();
      });
      player.play().catch((err: unknown) => {
        console.error("Playback failed", err);
      });
    });

    return () => {
      cancelled = true;
      if (activePlayer) {
        activePlayer.destroy();
      }
    };
  }, [loadIframe]);

  const handlePlayClick = () => {
    setLoadIframe(true);
    setIsPlaying(true);
  };

  return (
    <section
      className="relative z-[8] w-full overflow-visible bg-black-primary pb-20 pt-10"
      aria-label="Official Video Preview"
    >
      {/* Umbrella Curve Top */}
      <div className="absolute top-0 left-1/2 w-[155%] md:w-[135%] -translate-x-1/2 -translate-y-[98%] md:-translate-y-[99%] pointer-events-none overflow-hidden leading-[0]">
        <svg
          viewBox="0 0 1440 120"
          className="w-full h-[50px] md:h-[140px] fill-black-primary"
          preserveAspectRatio="none"
        >
          <path d="M0,120 C480,0 960,0 1440,120 Z" />
        </svg>
      </div>

      {/* Cinematic Golden Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[radial-gradient(circle,rgba(227,199,112,0.1)_0%,rgba(0,0,0,0)_70%)] blur-[100px] pointer-events-none z-0" />

      <div className="container relative z-10 mx-auto flex flex-col items-center px-4">
        {/* Chairperson Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8 md:mb-12 max-w-5xl"
        >
          <h2 className="heading-1 text-white uppercase">
            Hear from the{" "}
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#E3C770] via-[#F5E2A3] to-[#E3C770]">
              Chair
            </span>{" "}
            PSS 2027
          </h2>
        </motion.div>

        {/* Cinematic Video Player Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          viewport={{ once: true }}
          className="w-full max-w-5xl mx-auto relative"
        >
          {/* Outer glowing border */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-transparent via-[#E3C770]/20 to-transparent rounded-3xl blur-xl opacity-30 transition-opacity duration-500 pointer-events-none" />

          <div
            className="relative w-full bg-[#1A1A1C] p-3 md:p-5 rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.8)] select-none group/player overflow-hidden"
          >
            {/* Spinning Golden Border */}
            <div ref={borderRef} className="absolute inset-0 rounded-2xl pointer-events-none overflow-hidden z-0">
              {/* Faint static border behind to keep structure clear */}
              <div className="absolute inset-0 rounded-2xl border border-white/10" />

              {/* Spinning gradient */}
              <motion.div
                className="absolute top-1/2 left-1/2 w-[150%] aspect-square -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,transparent_30%,#E4C973_50%,transparent_70%)]"
                animate={spinActive ? { rotate: 360 } : { rotate: 0 }}
                transition={
                  spinActive
                    ? { repeat: Infinity, duration: 10, ease: "linear" }
                    : { duration: 0 }
                }
              />

              {/* Inner card background mask to reveal only the border */}
              <div className="absolute inset-[1px] bg-[#1A1A1C] rounded-[15px]" />
            </div>

            {/* Inner Rounded Video Frame (exactly 16:9 ratio, no aspect ratio distortion from parent padding) */}
            <div className="relative w-full aspect-video overflow-hidden bg-black border border-white/5 z-10 rounded-lg md:rounded-xl">
              {loadIframe && (
                <iframe
                  ref={iframeRef}
                  src={VIMEO_SRC}
                  className="w-full h-full border-0"
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  title="PSS 2027 Chair Invite"
                />
              )}

              <AnimatePresence>
                {!isPlaying && (
                  <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 z-20"
                  >
                    {/* Poster Image */}
                    <Image
                      src="/images/wisdom-2.png"
                      alt="PSS 2027 Chair Invite Poster"
                      fill
                      className="object-cover select-none pointer-events-none"
                    />

                    {/* Custom Circular Central Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-auto">
                      {/* Click interceptor to play */}
                      <div 
                        onClick={handlePlayClick}
                        className="absolute inset-0 cursor-pointer" 
                      />
                      
                      <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.3 }}
                        onClick={handlePlayClick}
                        className="relative z-30 w-[85%] max-w-[340px] md:w-auto px-4 py-3 md:px-8 md:py-4 rounded-full flex items-center justify-center gap-3 bg-black/75 border border-white/15 backdrop-blur-md text-white hover:bg-black hover:scale-105 transition-all duration-300 shadow-[0_15px_40px_rgba(0,0,0,0.9)] cursor-pointer group/playbtn"
                      >
                        {/* Play icon */}
                        <svg className="w-4 h-4 fill-current text-white transition-transform group-hover/playbtn:scale-110 flex-shrink-0" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                        <span className="text-sm md:text-base font-semibold tracking-wide select-none whitespace-nowrap xs:whitespace-normal">
                          Discover What’s Coming in 2027
                        </span>
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default memo(WisdomSection);
