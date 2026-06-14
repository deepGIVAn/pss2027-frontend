"use client";

import { useState, useContext, useEffect, useLayoutEffect, useCallback, useRef } from "react";
import Image, { ImageProps } from "next/image";
import { cn } from "@/src/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { LenisContext } from "./LenisContext";

interface ImageWithLoaderProps extends Omit<ImageProps, "onLoad" | "onError"> {
  containerClassName?: string;
  useSkeleton?: boolean;
  skeletonClassName?: string;
  variant?: "light" | "dark";
  onLoad?: ImageProps["onLoad"];
  onError?: ImageProps["onError"];
}

export default function ImageWithLoader({
  containerClassName,
  className,
  useSkeleton = true,
  skeletonClassName,
  variant = "light",
  alt,
  src,
  onLoad,
  onError,
  ...props
}: ImageWithLoaderProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const lenis = useContext(LenisContext);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setIsLoaded(false);
  }, [src]);

  useLayoutEffect(() => {
    const markIfLoaded = () => {
      const img = imageRef.current;
      if (img?.complete && img.naturalWidth > 0) {
        setIsLoaded(true);
      }
    };

    markIfLoaded();
    const frame = requestAnimationFrame(markIfLoaded);
    return () => cancelAnimationFrame(frame);
  }, [src]);

  const handleLoad = useCallback(
    (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
      setIsLoaded(true);
      if (lenis) {
        lenis.resize();
      }
      onLoad?.(e as Parameters<NonNullable<ImageProps["onLoad"]>>[0]);
    },
    [lenis, onLoad]
  );

  const handleError = useCallback(
    (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
      setIsLoaded(true);
      onError?.(e as Parameters<NonNullable<ImageProps["onError"]>>[0]);
    },
    [onError]
  );
  const defaultSkeletonBg = variant === "dark" ? "bg-[#181D20]" : "bg-neutral-100";

  return (
    <div
      className={cn(
        "relative overflow-hidden",
        props.fill && !containerClassName?.includes("absolute") && "w-full h-full",
        containerClassName
      )}
    >
      {/* Premium Pulsing Shimmer Placeholder */}
      <AnimatePresence>
        {!isLoaded && useSkeleton && (
          <motion.div
            key="skeleton"
            initial={{ opacity: 0.6 }}
            animate={{ opacity: [0.6, 0.9, 0.6] }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={cn(
              "absolute inset-0 w-full h-full",
              defaultSkeletonBg,
              skeletonClassName
            )}
          />
        )}
      </AnimatePresence>

      {/* Actual Image */}
      <Image
        ref={imageRef}
        src={src}
        alt={alt || "Image"}
        decoding="async"
        className={cn(
          "transition-opacity duration-500 ease-out",
          !props.fill && "relative",
          isLoaded ? "opacity-100" : "opacity-0",
          className
        )}
        onLoad={handleLoad}
        onError={handleError}
        {...props}
      />
    </div>
  );
}
