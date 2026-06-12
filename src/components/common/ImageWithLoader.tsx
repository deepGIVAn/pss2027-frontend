"use client";

import { useState, useContext } from "react";
import Image, { ImageProps } from "next/image";
import { cn } from "@/src/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { LenisContext } from "./LenisProvider";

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

  // Set default skeleton color based on variant
  const defaultSkeletonBg = variant === "dark" ? "bg-[#181D20]" : "bg-neutral-100";

  return (
    <div
      className={cn(
        "relative overflow-hidden",
        props.fill && "w-full h-full",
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
        src={src}
        alt={alt || "Image"}
        className={cn(
          "transition-opacity duration-500 ease-out",
          !props.fill && "relative",
          isLoaded ? "opacity-100" : "opacity-0",
          className
        )}
        onLoad={(e) => {
          setIsLoaded(true);
          // Let Lenis know the page size might have changed to maintain layout bounds
          if (lenis) {
            lenis.resize();
          }
          if (onLoad) onLoad(e);
        }}
        onError={(e) => {
          setIsLoaded(true); // Reveal container/alt text if loading fails
          if (onError) onError(e);
        }}
        {...props}
      />
    </div>
  );
}
