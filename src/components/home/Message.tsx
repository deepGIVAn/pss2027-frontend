"use client";

import React, { useState, memo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const VIMEO_SRC =
  "https://player.vimeo.com/video/1200841580?badge=0&autopause=0&player_id=0&app_id=58479&title=0&byline=0&portrait=0&api=1";

function Message() {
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
      className="relative z-[9] w-full overflow-visible bg-black-primary pb-24 pt-10"
      aria-label="Summit Video Message"
    >
      {/* Umbrella Curve Top referencing WisdomSection */}
      <div className="absolute top-0 left-1/2 w-[140%] -translate-x-1/2 -translate-y-[70%] md:-translate-y-[99%] pointer-events-none overflow-hidden leading-[0] z-0">
        <svg
          viewBox="0 0 1440 120"
          className="w-full h-[45px] md:h-[140px] fill-black-primary"
          preserveAspectRatio="none"
        >
          <path d="M0,120 C480,0 960,0 1440,120 Z" />
        </svg>
      </div>

      {/* Cinematic Golden Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85%] h-[85%] bg-[radial-gradient(circle,rgba(227,199,112,0.06)_0%,rgba(0,0,0,0)_70%)] blur-[120px] pointer-events-none z-0" />

      <div className="container relative z-10 mx-auto px-6 max-w-5xl">
        <div className="flex flex-col items-center gap-12 md:gap-16">
          
          {/* Top Portion: Overlapping Centered Video Player (sit half in black, half in white) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full relative z-20 -mt-[28.125%]"
          >
            {/* Heading in the white part above the video */}
            <div className="absolute bottom-full left-0 right-0 text-center mb-8 md:mb-14 pointer-events-none">
              <h2 className="heading-1 uppercase text-[#0A0B11]">
                MESSAGE FROM PRESIDENT PSAI
              </h2>
            </div>

            {/* Outer Glowing Golden Aura */}
            <div className="absolute -inset-1 bg-gradient-to-r from-transparent via-[#E3C770]/15 to-transparent rounded-3xl blur-2xl opacity-40 pointer-events-none" />

            <div
              className="relative w-full bg-[#12131A] p-2 md:p-3 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.9)] select-none group/player overflow-hidden border border-white/5"
            >
              {/* Spinning Golden Border Animation */}
              <div ref={borderRef} className="absolute inset-0 rounded-2xl pointer-events-none overflow-hidden z-0">
                <div className="absolute inset-0 rounded-2xl border border-white/5" />
                <motion.div
                  className="absolute top-1/2 left-1/2 w-[160%] aspect-square -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,transparent_40%,#E4C973_50%,transparent_60%)]"
                  animate={spinActive ? { rotate: 360 } : { rotate: 0 }}
                  transition={
                    spinActive
                      ? { repeat: Infinity, duration: 12, ease: "linear" }
                      : { duration: 0 }
                  }
                />
                <div className="absolute inset-[1px] bg-[#12131A] rounded-[15px]" />
              </div>

              {/* Inner Video Container (exactly 16:9 ratio, no aspect ratio distortion from parent padding) */}
              <div className="relative w-full aspect-video overflow-hidden bg-black rounded-lg border border-white/5 z-10">
                {loadIframe && (
                  <iframe
                    ref={iframeRef}
                    src={VIMEO_SRC}
                    className="w-full h-full border-0"
                    allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    title="PSAI President Invite PSS 2027"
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
                        src="/images/president.avif"
                        alt="Thumbnail"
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
                          className="relative z-30 w-16 h-16 rounded-full flex items-center justify-center bg-black/85 border border-[#E3C770]/30 backdrop-blur-md text-[#E3C770] hover:bg-black hover:scale-110 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.85)] cursor-pointer group/playbtn"
                        >
                          <svg className="w-6 h-6 fill-current transition-transform group-hover/playbtn:scale-110 ml-0.5" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default memo(Message);
