# Web Performance & Smooth Scroll Image Integration Guide

This guide describes how to achieve a premium, high-performance, and visually seamless website experience by integrating the **`ImageWithLoader`** component with **Lenis Smooth Scroll**. 

By combining modern image optimization, hardware-accelerated animations, and momentum scrolling, you can eliminate Cumulative Layout Shift (CLS), maintain a consistent 60+ FPS scroll speed, and present buttery-smooth entry animations as content lazy-loads.

---

## ⚡ Core Principles of High-Performance Scrolling

When combining smooth scroll (Lenis) and lazy-loaded images, the primary performance threats are **layout shifts** and **main-thread blocking**.

1. **Eliminate Cumulative Layout Shift (CLS)**: Smooth scroll libraries calculate the total scrollable height of the page on load. If images load asynchronously without predefined dimensions, the page height will shift. This causes Lenis's scrollbar alignment and scroll interpolation to jitter or break.
2. **Prioritize Above-the-Fold Images**: Above-the-fold images must load instantly using `priority={true}` to prevent the user from seeing blank screens or loaders on initial page paint.
3. **Lazy-Load Below-the-Fold Images**: Standard images should only load when approaching the viewport (`loading="lazy"`) to conserve network resources.
4. **Hardware Acceleration**: Fade-ins and hovers must run on the GPU (`transform-gpu`) to avoid triggering layout paints during scrolling.

---

## 📦 The `ImageWithLoader` Component

The `ImageWithLoader` component wraps Next.js’s `<Image>` with a **Framer Motion** skeleton loader. It manages its own loading state and transitions smoothly from placeholder to full resolution.

📄 **[`components/ImageWithLoader.tsx`](file:///c:/Workspace/shalyn/frontend_shalyn/components/ImageWithLoader.tsx)**

```tsx
'use client';

import { useState } from 'react';
import Image, { ImageProps } from 'next/image';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface ImageWithLoaderProps extends ImageProps {
  containerClassName?: string;
  useSkeleton?: boolean;
}

export default function ImageWithLoader({
  containerClassName,
  className,
  useSkeleton = true,
  alt,
  src,
  ...props
}: ImageWithLoaderProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={cn("relative overflow-hidden", props.fill && "w-full h-full", containerClassName)}>
      {/* Loading Skeleton/Placeholder */}
      <AnimatePresence>
        {!isLoaded && useSkeleton && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 bg-[#F0F0F0] z-10"
          />
        )}
      </AnimatePresence>

      {/* Actual Image */}
      <Image
        src={src}
        alt={alt || "Image"}
        className={cn(
          "transition-opacity duration-500 ease-out",
          isLoaded ? "opacity-100" : "opacity-0",
          className
        )}
        onLoad={(e) => {
          setIsLoaded(true);
          if (props.onLoad) props.onLoad(e);
        }}
        onError={(e) => {
          setIsLoaded(true); // Reveal container/alt text if loading fails
          if (props.onError) props.onError(e);
        }}
        {...props}
      />
    </div>
  );
}
```

### Key Optimizations in the Component:
* **Pre-calculated Space**: The wrapper contains `relative overflow-hidden` and automatically matches `w-full h-full` if `props.fill` is active. This forces the browser to reserve the exact layout space before the asset arrives.
* **Opacity Fade-in**: Instead of popping in abruptly, the image fades in gently (`opacity-100` over `500ms` with `ease-out`) which coordinates beautifully with smooth scroll momentum.
* **Skeleton Unmounting**: Framer Motion’s `<AnimatePresence>` ensures that the skeleton div is fully unmounted once loading is complete, freeing up memory and DOM complexity.

---

## ⚙️ Next.js Global Image Optimization Config

For optimal image compression and delivery, configure your Next.js configuration to automatically serve next-generation formats (AVIF/WebP) and cache assets aggressively.

📄 **`next.config.ts` / `next.config.js`**

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve next-gen image formats dynamically based on browser capability
    formats: ['image/avif', 'image/webp'],
    
    // Set custom device breakpoint sizes to optimize responsive srcset generation
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    
    // Add remote domains if loading images from an external CMS or API
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
    
    // Enable aggressive client-side and CDN caching
    minimumCacheTTL: 60,
  },
};

export default nextConfig;
```

---

## 🌀 Smooth Scroll (Lenis) Compatibility & Sync

Smooth scroll libraries intercept user input and translate it into programmatic window translation. To ensure `ImageWithLoader` works seamlessly with this process:

### 1. Maintain Static Container Aspect Ratios
Never let an image size dictate its container's size dynamically. Always define the aspect ratio of the parent wrapper:
```tsx
// Correct
<div className="relative aspect-video w-full">
  <ImageWithLoader src="/example.jpg" fill alt="Fixed Aspect Ratio Image" />
</div>
```

### 2. Recalculate Scroll Height on Dynamic Layout Changes
If your page does contain sections that expand dynamically upon image load (e.g., dynamic grid adjustments), you **must** notify Lenis to recalculate the page scroll dimensions:
```typescript
import { useLenis } from 'lenis/react';

// Inside your custom component
const lenis = useLenis();

const handleImageLoad = () => {
  if (lenis) {
    lenis.resize(); // Re-calculates total page scroll bounds
  }
};
```

### 3. Handle Scroll Isolation (`data-lenis-prevent`)
To stop Lenis from scroll-hijacking inside independent scrollable areas (e.g., image zoom modals or chat dialogs overlaying the optimized pages), assign the `data-lenis-prevent` attribute to your modal wrapper:
```tsx
<div className="fixed inset-0 overflow-y-auto" data-lenis-prevent>
  {/* Content scrolls independently, background page scroll is locked */}
</div>
```

---

## 🌟 Real-World Implementations

Here is how these optimization mechanics are integrated within this project's core components:

### 1. Above-the-Fold Hero Background
In the **[`HeroSection`](file:///c:/Workspace/shalyn/frontend_shalyn/components/Index/HeroSection.tsx)**, the hero background image is optimized to render instantly, bypassing skeleton state for immediate user impact:

```tsx
<div className="absolute inset-0 w-full h-[60vh] md:h-full z-0 select-none pointer-events-none">
  <ImageWithLoader
    src="/images/hero_bg.avif"
    alt="Hero background"
    fill
    priority            // 👈 Instant load, no lazy loading above the fold
    useSkeleton={false}  // 👈 Disable skeleton wrapper for a faster initial paint
    sizes="100vw"
    className="object-cover"
  />
</div>
```

### 2. Smooth Scrolling Swiper Carousel Cards
In the **[`LifeInMotion`](file:///c:/Workspace/shalyn/frontend_shalyn/components/Index/LifeInMotion.tsx)** section, we render a highly interactive horizontal slider. 

To maintain 60 FPS while scrolling vertically, we wrap the slides inside a GPU-accelerated motion element and feed individual aspect ratios to the `ImageWithLoader`:

```tsx
<motion.div
  whileHover={{ scale: 1.02 }}
  transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }} // Bezier easing
  className="transform-gpu relative aspect-[4/5] w-full overflow-hidden rounded-2xl" // 👈 GPU-accelerated and aspect locked
>
  <ImageWithLoader 
    src={slide.imageUrl}
    alt={slide.title}
    fill
    sizes="(max-width: 768px) 100vw, 33vw"
    className="object-cover transition-transform duration-700 hover:scale-105"
  />
</motion.div>
```

---

## 💡 Quick Integration Checklist for New Projects

1. **Install Packages**: Install `framer-motion`, `lenis`, and `lucide-react` (or any utility packages).
2. **Setup Global Config**: Update `next.config.ts` to include AVIF/WebP image formats.
3. **Add Component**: Copy the `ImageWithLoader.tsx` source code into your UI library.
4. **Define Container Bounds**: Always apply layout containers (aspect ratios or static dimensions) when calling the component.
5. **Apply Priority**: Mark hero and above-the-fold images with the `priority` flag.
6. **Integrate Lenis**: Wrap your layout in the custom `<SmoothScroll>` wrapper and ensure `scroll-behavior: auto` is declared in global styles to prevent scroll fighting.
