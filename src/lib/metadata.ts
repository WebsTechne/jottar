import type { Metadata } from "next";

export const SITE_NAME = "Jottar";
export const DEFAULT_TITLE = "Jottar — Jot things down";
export const SITE_DESCRIPTION =
  "Jot things down as they come. Jottar keeps your thoughts organized, searchable, and easy to return to.";

// Used for metadataBase, robots.txt and the sitemap.
export const APP_URL = (
  process.env.NEXT_PUBLIC_APP_URL ?? "https://jottar.vercel.app"
).replace(/\/$/, "");

// Tells search engines not to index a page or follow its links.
export const noIndex: NonNullable<Metadata["robots"]> = {
  index: false,
  follow: false,
};
