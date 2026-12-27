import type { MetadataRoute } from "next";
import { APP_URL } from "@/lib/metadata";

// Only /api/ is blocked here on purpose. A noindex tag only works if the
// crawler is allowed to fetch the page, so /s/, /auth/ and the app pages are
// kept out of search with noindex instead of a Disallow rule.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${APP_URL}/sitemap.xml`,
  };
}
