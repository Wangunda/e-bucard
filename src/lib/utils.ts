// Canonical production URL, used for SEO metadata (metadataBase, sitemap,
// robots.txt) where a build-time constant is required. Update this if the
// app moves to a custom domain.
export const SITE_URL = "https://e-bucard.vercel.app";

export function extractSlug(decodedText: string) {
  const trimmed = decodedText.trim();

  try {
    const url = new URL(trimmed);
    const match = url.pathname.match(/\/c\/([^/?#]+)/);
    if (match) return match[1];
  } catch {
    // Not a URL — fall through to treating it as a raw slug.
  }

  const bareMatch = trimmed.match(/\/c\/([^/?#]+)/);
  if (bareMatch) return bareMatch[1];

  return trimmed;
}

export function initials(name: string | null | undefined) {
  if (!name) return "?";
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}
