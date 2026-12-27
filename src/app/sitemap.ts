import type { MetadataRoute } from "next";
import { APP_URL } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${APP_URL}/welcome`, changeFrequency: "monthly", priority: 1 },
    // Add /legal/privacy and /legal/terms here once those pages exist.
  ];
}
