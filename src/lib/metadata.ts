import type { Metadata } from "next";

export const SITE_NAME = "Jottar";
export const DEFAULT_TITLE = "Jottar — Jot things down";
export const SITE_DESCRIPTION =
  "Jot things down as they come. Jottar keeps your thoughts organized, searchable, and easy to return to.";

// Used for metadataBase, robots.txt and the sitemap. Set NEXT_PUBLIC_APP_URL
// in Vercel to your real production URL, including https://
export const APP_URL = (
  process.env.NEXT_PUBLIC_APP_URL ?? "https://jottar.vercel.app"
).replace(/\/$/, "");

// Tells search engines not to index a page or follow its links.
export const noIndex: NonNullable<Metadata["robots"]> = {
  index: false,
  follow: false,
};

// Short plain-text preview for descriptions: collapses whitespace, cuts at a
// word boundary and adds "…". Counts characters, not UTF-16 units, so emoji
// are never cut in half. max <= 0 returns "".
export function excerpt(text: string, max = 140): string {
  if (max <= 0) return "";
  const chars = Array.from(text.replace(/\s+/g, " ").trim());
  if (chars.length <= max) return chars.join("");
  const cut = chars.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  const kept = lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut;
  return `${kept.join("").trimEnd()}…`;
}
