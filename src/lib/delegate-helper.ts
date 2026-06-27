/**
 * Generates a URL-friendly slug from a delegate's full name.
 */
export function getDelegateSlug(fullname: string): string {
  if (!fullname) return "";
  return fullname
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "") // Remove non-word chars
    .replace(/[\s_]+/g, "-") // Replace spaces/underscores with dashes
    .replace(/^-+|-+$/g, ""); // Trim leading/trailing dashes
}

/**
 * Safely formats LinkedIn URLs to ensure they have the protocol prefix.
 */
export function formatLinkedInUrl(url: string): string {
  if (!url) return "#";
  const cleaned = url.trim();
  if (cleaned.startsWith("http://") || cleaned.startsWith("https://")) {
    return cleaned;
  }
  return `https://${cleaned}`;
}
