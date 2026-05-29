"use client";

import React, { useRef, useState, useEffect, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface MessageProps {
  title?: string;
  description?: string;
  highlightText?: string;
  accentText?: string;
  className?: string;
}

function Message({
  title = "Lorem ipsum dolor sit amet",
  description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  highlightText = "Lorem, President",
  accentText = "Professional Speakers Summit",
  className = "",
}: MessageProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [showControls, setShowControls] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Formatting helper
  const formatTime = (timeInSeconds: number) => {
    if (isNaN(timeInSeconds)) return "0:00";
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  // Play/Pause toggle
  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) {
      video.pause();
    } else {
      video.play().catch((err) => {
        console.error("Failed to play video:", err);
      });
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onPlay = () => {
      setIsPlaying(true);
      setHasStarted(true);
    };
    const onPause = () => setIsPlaying(false);
    const onTimeUpdate = () => setCurrentTime(video.currentTime);
    const onDurationChange = () => setDuration(video.duration);

    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("durationchange", onDurationChange);

    if (video.duration) {
      setDuration(video.duration);
    }

    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.removeEventListener("durationchange", onDurationChange);
    };
  }, []);

  // Controls Visibility Timer
  const resetControlsTimeout = () => {
    if (!hasStarted) {
      setShowControls(false);
      return;
    }
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    if (isPlaying) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 3000);
    }
  };

  useEffect(() => {
    resetControlsTimeout();
    return () => {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, [isPlaying, hasStarted]);

  const handleMouseMove = () => {
    resetControlsTimeout();
  };

  const handleMouseLeave = () => {
    if (isPlaying) {
      setShowControls(false);
    }
  };

  // Fullscreen management
  const toggleFullscreen = () => {
    const container = containerRef.current;
    if (!container) return;

    if (!document.fullscreenElement) {
      container.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch((err) => {
        console.error("Fullscreen error:", err);
      });
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  // Mute & Volume control
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    if (videoRef.current) {
      videoRef.current.volume = newVol;
      videoRef.current.muted = newVol === 0;
      setIsMuted(newVol === 0);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
    if (nextMuted) {
      videoRef.current.volume = 0;
    } else {
      videoRef.current.volume = volume > 0 ? volume : 0.8;
      if (volume === 0) setVolume(0.8);
    }
  };

  // Progress scrub control
  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = nextTime;
      setCurrentTime(nextTime);
    }
  };

  const handleDoubleClick = () => {
    toggleFullscreen();
  };

  const renderTitle = (str: string) => {
    const target = "sit amet";
    const index = str.toLowerCase().indexOf(target);
    if (index === -1) return str;

    const before = str.substring(0, index);
    const match = str.substring(index, index + target.length);
    const after = str.substring(index + target.length);

    return (
      <>
        {before}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E3C770] via-[#F5E2A3] to-[#E3C770] font-semibold">
          {match}
        </span>
        {after}
      </>
    );
  };

  return (
    <section
      className={`relative z-[9] w-full overflow-visible bg-black-primary pb-24 pt-10 ${className}`}
      aria-label="Summit Video Message"
    >
      {/* Umbrella Curve Top referencing WisdomSection */}
      <div className="absolute top-0 left-1/2 w-[140%] -translate-x-1/2 -translate-y-[99%] pointer-events-none overflow-hidden leading-[0] z-0">
        <svg
          viewBox="0 0 1440 120"
          className="w-full h-[60px] md:h-[140px] fill-black-primary"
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
            {/* Outer Glowing Golden Aura */}
            <div className="absolute -inset-1 bg-gradient-to-r from-transparent via-[#E3C770]/15 to-transparent rounded-3xl blur-2xl opacity-40 pointer-events-none" />

            <div
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative w-full aspect-video bg-[#12131A] p-2 md:p-3 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.9)] select-none group/player overflow-hidden border border-white/5"
            >
              {/* Spinning Golden Border Animation */}
              <div className="absolute inset-0 rounded-2xl pointer-events-none overflow-hidden z-0">
                <div className="absolute inset-0 rounded-2xl border border-white/5" />
                <motion.div
                  className="absolute top-1/2 left-1/2 w-[160%] aspect-square -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,transparent_40%,#E4C973_50%,transparent_60%)]"
                  animate={{ rotate: 360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 12,
                    ease: "linear",
                  }}
                />
                <div className="absolute inset-[1px] bg-[#12131A] rounded-[15px]" />
              </div>

              {/* Inner Video Container */}
              <div className="relative w-full h-full overflow-hidden bg-black rounded-lg border border-white/5 z-10">
                <img
                  src="/images/president.avif"
                  alt="Thumbnail"
                  className="w-full h-full object-cover"
                />

                {/* Clickable Overlay to Play/Pause */}
                <div
                  onClick={togglePlay}
                  onDoubleClick={handleDoubleClick}
                  className="absolute inset-0 z-10 cursor-pointer"
                />

                {/* Glow frame overlay on hover */}
                <div className="absolute inset-0 pointer-events-none border border-white/5 rounded-lg z-10 group-hover/player:border-[#E3C770]/25 transition-colors duration-500" />

                {/* Central Play/Pause Circular Button */}
                <AnimatePresence>
                  {!isPlaying && (
                    <motion.button
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.3 }}
                      onClick={togglePlay}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-16 h-16 rounded-full flex items-center justify-center bg-black/85 border border-[#E3C770]/30 backdrop-blur-md text-[#E3C770] hover:bg-black hover:scale-110 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.85)] cursor-pointer group/playbtn"
                    >
                      <svg className="w-6 h-6 fill-current transition-transform group-hover/playbtn:scale-110 ml-0.5" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </motion.button>
                  )}
                </AnimatePresence>

                {/* Video HUD Control Bar */}
                <div
                  className={`absolute bottom-0 left-0 right-0 z-30 p-3 bg-gradient-to-t from-black/95 via-black/50 to-transparent transition-all duration-300 flex flex-col gap-2 ${
                    showControls ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
                  }`}
                >
                  {/* Progress scrub bar */}
                  <div className="relative group/progress flex items-center h-3 cursor-pointer">
                    <input
                      type="range"
                      min={0}
                      max={duration || 100}
                      value={currentTime}
                      onChange={handleScrub}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                    />
                    <div className="absolute left-0 right-0 h-1 bg-white/20 rounded-full overflow-hidden group-hover/progress:h-1.5 transition-all duration-200">
                      <div
                        className="h-full bg-gradient-to-r from-[#E3C770] to-[#F5E2A3] rounded-full relative"
                        style={{ width: `${(currentTime / (duration || 1)) * 100}%` }}
                      >
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white border border-[#E3C770] rounded-full scale-0 group-hover/progress:scale-100 transition-all duration-200 shadow-[0_0_8px_rgba(227,199,112,0.8)]" />
                      </div>
                    </div>
                  </div>

                  {/* Control elements */}
                  <div className="flex items-center justify-between text-white text-xs">
                    <div className="flex items-center gap-3">
                      {/* Play/Pause icon control */}
                      <button
                        onClick={togglePlay}
                        className="p-1 hover:text-[#E3C770] transition-colors duration-200 cursor-pointer flex items-center justify-center"
                        aria-label={isPlaying ? "Pause" : "Play"}
                      >
                        {isPlaying ? (
                          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                          </svg>
                        ) : (
                          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        )}
                      </button>

                      {/* Volume controls */}
                      <div className="flex items-center gap-1.5 group/volcontainer">
                        <button
                          onClick={toggleMute}
                          className="p-1 hover:text-[#E3C770] transition-colors duration-200 cursor-pointer flex items-center justify-center"
                          aria-label={isMuted ? "Unmute" : "Mute"}
                        >
                          {isMuted ? (
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                              <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.21.05-.42.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                            </svg>
                          ) : (
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                            </svg>
                          )}
                        </button>

                        <div className="relative w-12 h-3 flex items-center cursor-pointer overflow-hidden max-w-0 group-hover/volcontainer:max-w-[48px] transition-all duration-300 ease-out">
                          <input
                            type="range"
                            min={0}
                            max={1}
                            step={0.05}
                            value={isMuted ? 0 : volume}
                            onChange={handleVolumeChange}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                          />
                          <div className="absolute left-0 right-0 h-0.5 bg-white/20 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-white rounded-full relative"
                              style={{ width: `${(isMuted ? 0 : volume) * 100}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Time display */}
                      <span className="font-mono opacity-85 select-none">
                        {formatTime(currentTime)} / {formatTime(duration)}
                      </span>
                    </div>

                    {/* Fullscreen Button */}
                    <button
                      onClick={toggleFullscreen}
                      className="p-1 hover:text-[#E3C770] transition-colors duration-200 cursor-pointer flex items-center justify-center"
                      aria-label="Toggle Fullscreen"
                    >
                      {isFullscreen ? (
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                          <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z" />
                        </svg>
                      ) : (
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                          <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bottom Portion: Elegant Centered Lorem Message Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            viewport={{ once: true }}
            className="w-full flex flex-col items-center text-center max-w-4xl"
          >
            {/* Elegant Header Title */}
            <h2 className="text-3xl md:text-5xl font-light text-white tracking-tight leading-tight mb-8">
              {renderTitle(title)}
            </h2>

            {/* Layout with Golden-Blue Brand Accent Lines surrounding description */}
            <div className="flex flex-col items-center relative w-full px-4 md:px-8">
              
              {/* Wrapped description framed by left and right vertical accent lines */}
              <div className="flex items-stretch justify-center gap-6 md:gap-8 max-w-3xl w-full my-6">
                
                {/* Left vertical brand accent line (3-color gradient) with increased height */}
                <motion.div
                  initial={{ scaleY: 0, opacity: 0 }}
                  whileInView={{ scaleY: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="w-[2px] -my-3 md:-my-6 rounded-full shrink-0 z-10 origin-top bg-gradient-to-b from-[#E3C770] via-[#0076B1] to-[#0A2947]"
                />

                {/* Description paragraph */}
                <p className="text-gray-300/90 text-sm md:text-base lg:text-[17px] font-normal leading-relaxed tracking-normal flex-1 py-1">
                  {description}
                </p>

                {/* Right vertical brand accent line (3-color gradient) with increased height */}
                <motion.div
                  initial={{ scaleY: 0, opacity: 0 }}
                  whileInView={{ scaleY: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="w-[2px] -my-3 md:-my-6 rounded-full shrink-0 z-10 origin-bottom bg-gradient-to-b from-[#E3C770] via-[#0076B1] to-[#0A2947]"
                />
              </div>

              {/* President / Summit Signature details */}
              <div className="flex flex-col items-center mt-2">
                <p className="text-white text-base md:text-lg font-semibold tracking-wide">
                  {highlightText}
                </p>
                <p className="text-transparent bg-clip-text bg-gradient-to-r from-[#E3C770] to-[#F5E2A3] font-medium text-xs md:text-sm tracking-widest uppercase mt-1">
                  {accentText}
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default memo(Message);


