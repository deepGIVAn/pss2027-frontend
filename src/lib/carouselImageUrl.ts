/** Next.js image optimizer URL for Three.js TextureLoader (same-origin). */
export function carouselTextureUrl(path: string, isMobile: boolean): string {
  const width = isMobile ? 640 : 828;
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
