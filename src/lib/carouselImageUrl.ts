/** Next.js image optimizer URL for Three.js TextureLoader (same-origin). */
export function carouselTextureUrl(path: string, isMobile: boolean): string {
  // Ultra-lightweight 384px width for mobile viewports to prevent memory pressure.
  // Next.js restricts allowed qualities to 75 by default to prevent cache/CPU abuse.
  const width = isMobile ? 384 : 828;
  return `/_next/image?url=${encodeURIComponent(path)}&w=${width}&q=75`;
}

export const CAROUSEL_IMAGES = [
  "/images/carousel/1.webp",
  "/images/carousel/2.webp",
  "/images/carousel/3.webp",
  "/images/carousel/4.webp",
  "/images/carousel/5.webp",
  "/images/carousel/6.avif",
  "/images/carousel/8.webp",
  "/images/carousel/11.avif",
  "/images/carousel/13.avif",
  "/images/carousel/9.avif",
  "/images/carousel/14.avif",
  "/images/carousel/15.avif",
];
