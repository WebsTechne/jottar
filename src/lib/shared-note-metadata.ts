import type { Metadata } from "next";
import { extractPlainText } from "@/lib/helpers/note-stats";
import type { SharedNote } from "@/lib/fetch/get-shared-note";
import { SITE_NAME, excerpt, noIndex } from "@/lib/metadata";

// How much of the note appears in link previews
const PREVIEW_CHARS = 140;
const FALLBACK_DESCRIPTION = "A note shared on Jottar.";

export function buildSharedMetadata(note: SharedNote | null): Metadata {
  // Missing, revoked and malformed links fall back to the generic metadata in
  // (share)/layout.tsx, so nothing reveals whether a note exists.
  if (!note) return {};

  const title = note.title?.trim() || "Untitled note";
  const description =
    excerpt(extractPlainText(note.content), PREVIEW_CHARS) ||
    FALLBACK_DESCRIPTION;
  const owner = note.user?.displayUsername; // undefined for anonymous links

  return {
    title,
    description,
    robots: noIndex, // previews still work; this only keeps it out of search
    referrer: "no-referrer", // keeps the token out of Referer headers
    authors: owner ? [{ name: owner }] : undefined,
    openGraph: {
      type: "website",
      siteName: `Shared on ${SITE_NAME}`,
      title,
      description,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
