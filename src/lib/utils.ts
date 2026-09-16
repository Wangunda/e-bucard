export function getSiteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
    /\/$/,
    ""
  );
}

export function cardUrl(slug: string) {
  return `${getSiteUrl()}/c/${slug}`;
}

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
