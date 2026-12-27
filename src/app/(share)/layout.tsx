import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE_NAME, noIndex } from "@/lib/metadata";

const TITLE = "Shared note";
const DESCRIPTION = "A note shared with you on Jottar.";

// Deliberately generic: link-preview bots fetch these tags, so nothing from
// the note (title, text, owner) may appear here.
export const metadata: Metadata = {
  // The object form keeps the "· Jottar" suffix for pages below. A plain string
  // title here would reset the root template for everything under /s/.
  title: {
    default: `${TITLE} · Shared on ${SITE_NAME}`,
    template: `%s · Shared on ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  robots: noIndex,
  referrer: "no-referrer", // keep the token out of Referer headers
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function ShareLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
