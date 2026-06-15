"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image, { ImageProps } from "next/image";
import { cn } from "@/src/lib/utils";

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
  const [mounted, setMounted] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  // Set mounted state once on client-side mount
  useEffect(() => {
    setMounted(true);
  }, []);

  // Reset isLoaded and check cache synchronously when src changes
  useEffect(() => {
    setIsLoaded(false);

    const img = imageRef.current;
    if (img?.complete && img.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [src]);

  const handleLoad = useCallback(
    (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
      setIsLoaded(true);
      onLoad?.(e as Parameters<NonNullable<ImageProps["onLoad"]>>[0]);
    },
    [onLoad]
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
      {/* Hardware-accelerated CSS transition skeleton placeholder (No Framer Motion overhead) */}
      {mounted && useSkeleton && (
        <div
          className={cn(
            "absolute inset-0 w-full h-full transition-opacity duration-500 ease-out pointer-events-none",
            isLoaded ? "opacity-0" : "opacity-100 animate-pulse",
            defaultSkeletonBg,
            skeletonClassName
          )}
        />
      )}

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
