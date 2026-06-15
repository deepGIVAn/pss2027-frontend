/** Next.js image optimizer URL for Three.js TextureLoader (same-origin). */
export function carouselTextureUrl(path: string, isMobile: boolean): string {
  const width = isMobile ? 480 : 828;
  return `/_next/image?url=${encodeURIComponent(path)}&w=${width}&q=75`;
}
