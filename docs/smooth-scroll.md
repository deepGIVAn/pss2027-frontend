# Smooth Scroll Integration Guide

This guide explains how we achieved a buttery-smooth, premium momentum scrolling experience in this project using **Lenis**, and how it integrates flawlessly with highly interactive elements like the images carousel in the [LifeInMotion](file:///c:/Workspace/shalyn/frontend_shalyn/components/Index/LifeInMotion.tsx) section.

---

## Architecture Overview

Smooth scroll in this application is implemented using **Lenis** (a lightweight, robust scroll library by Studio Freight / Darkroom). It intercepts the user's scroll events (wheel, touch, trackpad) and interpolates them over time using a custom easing function. 

This results in:
1. **Momentum Scrolling**: A natural scroll acceleration and decelerated stopping motion.
2. **Synchronized Animations**: Framer Motion and GSAP scroll triggers sync perfectly with the animation frames because Lenis uses a custom requestAnimationFrame loop.
3. **Optimized Rendering**: Eliminates visual jitters or layout shifts (especially on screens with high-refresh rates).

---

## 🛠️ Step-by-Step Implementation

### Step 1: Install Dependencies

To set this up, install the core smooth scroll package (`lenis`) along with animation packages (`framer-motion` and `swiper` for interactive slides):

```bash
pnpm add lenis framer-motion swiper
# or using npm
npm install lenis framer-motion swiper
```

---

### Step 2: Create the SmoothScroll Component

We create a reusable React client component that initializes Lenis, runs the animation loop, and cleans up resources when the component unmounts.

📄 **[`components/SmoothScroll.tsx`](file:///c:/Workspace/shalyn/frontend_shalyn/components/SmoothScroll.tsx)**

```tsx
'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import Lenis from 'lenis';

interface SmoothScrollProps {
  children: ReactNode;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const rafHandleRef = useRef<number | null>(null);

  useEffect(() => {
    // 1. Initialize Lenis with custom smooth scroll properties
    const lenis = new Lenis({
      duration: 1.4,                    // Slower deceleration for a high-end feel
      easing: (t: number) => {
        // Custom exponential ease-out for a premium, buttery transition
        return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      },
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,               // 1:1 speed ratio for natural tracking
      touchMultiplier: 2,               // Responsive touch-based multiplier
      infinite: false,
    });

    lenisRef.current = lenis;

    // 2. Setup the requestAnimationFrame (raf) render loop
    const raf = (time: number) => {
      lenis.raf(time);
      rafHandleRef.current = requestAnimationFrame(raf);
    };
    
    rafHandleRef.current = requestAnimationFrame(raf);

    // 3. Clean up the loop and destroy Lenis instance on unmount
    return () => {
      if (rafHandleRef.current) {
        cancelAnimationFrame(rafHandleRef.current);
      }
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <>{children}</>;
}
```

#### Explaining the Settings:
* **`duration` (1.4)**: Sets the scroll duration. The value `1.4` is slightly longer than the default, allowing the page to slide gently to a stop.
* **`easing` (Exponential Ease-out)**: The custom formula `1 - 2^(-10t)` gives a luxurious feel—fast response at the beginning of the scroll, and a slow, gradual deceleration at the end.
* **`touchMultiplier` (2)**: Enhances responsiveness on mobile and touch devices so scrolls don't feel sluggish.

---

### Step 3: Configure CSS Setup

For Lenis to calculate container heights correctly and prevent browser defaults from conflicting, add the following CSS to your global stylesheet.

📄 **[`app/globals.css`](file:///c:/Workspace/shalyn/frontend_shalyn/app/globals.css)**

```css
/* Enable Lenis-specific styles */
html.lenis {
  height: auto;
}

.lenis.lenis-smooth {
  scroll-behavior: auto;
}

.lenis.lenis-smooth [data-lenis-prevent] {
  overscroll-behavior: contain;
}

.lenis.lenis-stopped {
  overflow: hidden;
}

.lenis.lenis-scrolling iframe {
  pointer-events: none;
}
```

#### Why are these styles critical?
1. **`scroll-behavior: auto`**: Overrides the browser's default smooth scroll so it doesn't fight Lenis's JavaScript-based calculations.
2. **`pointer-events: none` on iframes**: When a user scrolls past an `iframe` (e.g. YouTube videos, maps), the iframe normally captures mouse events and stops the scroll. This rule guarantees scrolls remain uninterrupted.

---

### Step 4: Wrap the Layout

Wrap the global layout in your RootLayout to apply the smooth scroll site-wide.

📄 **[`app/layout.tsx`](file:///c:/Workspace/shalyn/frontend_shalyn/app/layout.tsx)**

```tsx
import SmoothScroll from "@/components/SmoothScroll";
import ThemeProvider from "@/components/ThemeProvider";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <SmoothScroll>
            {children}
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
```

---

## 🌟 Interaction with the Images Section (`LifeInMotion`)

One of the highlights of this setup is how the smooth scroll acts in tandem with the highly visual **"A Life In Motion"** carousel. 

📄 **[`components/Index/LifeInMotion.tsx`](file:///c:/Workspace/shalyn/frontend_shalyn/components/Index/LifeInMotion.tsx)**

This section displays cards in a horizontal carousel using Swiper, and each card holds a beautiful image wrapped in Framer Motion wrappers.

### Visual Harmony:
1. **Hardware Acceleration**: Each card component is designated with `transform-gpu` to offload transition rendering directly to the graphic processor, eliminating micro-stutters during high-speed page scrolling.
2. **Bezier Transition Interpolation**: When a user hovers over an image card, we scale the image and reveal the description using a custom ease transition:
   ```ts
   transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }} // Custom ease-out cubic
   ```
   Because Lenis keeps the layout paint rate synchronized with `requestAnimationFrame`, hover events are registered immediately, even while the page is decelerating.
3. **Swiper Horizontal Carousel**: Swiping horizontally using trackpad or touch behaves naturally alongside vertical scroll inertia because Lenis isolates vertical gesture events.

---

## ⚠️ Handling Modals and Overlays (`data-lenis-prevent`)

If you have a component on the page that has its own scrollbar (like a chat container or a popup modal), Lenis will try to scroll the entire window by default.

To fix this, you must apply the `data-lenis-prevent` attribute to the container.

### Example 1: Custom PopUp Modal
In **[`components/PopUp.tsx`](file:///c:/Workspace/shalyn/frontend_shalyn/components/PopUp.tsx)**, the overlay container prevents Lenis from scroll-hijacking:
```tsx
<motion.div
  className="fixed inset-0 bg-black/40 backdrop-blur-md z-[300] overflow-y-auto flex items-center justify-center"
  data-lenis-prevent  /* 👈 Critical: Prevents Lenis from scrolling background page */
  onClick={onClose}
>
  {/* Content */}
</motion.div>
```

### Example 2: Chatbot Container
In **[`components/Bot.tsx`](file:///c:/Workspace/shalyn/frontend_shalyn/components/Bot.tsx)**, the inner scroll window uses:
```tsx
<div 
  className="flex-1 overflow-y-auto" 
  data-lenis-prevent  /* 👈 Allows inner chat history to scroll smoothly */
>
  {messages}
</div>
```

---

## 💡 Developer Checklist for Integrating in a New Project

1. Install `lenis` using your package manager.
2. Add the custom [SmoothScroll.tsx](file:///c:/Workspace/shalyn/frontend_shalyn/components/SmoothScroll.tsx) component wrapper into your component library.
3. Include the `.lenis` styling block inside `globals.css`.
4. Wrap your main layout file (`layout.tsx` or `_app.tsx`) with the `<SmoothScroll>` wrapper.
5. Identify any sub-scrolling zones (e.g. drop-down menus, chatbot windows, or popups) and insert the `data-lenis-prevent` attribute to ensure proper scroll scope.
6. Enable `transform-gpu` and smooth bezier curves on graphical cards to maintain fluid rendering while scrolling.
