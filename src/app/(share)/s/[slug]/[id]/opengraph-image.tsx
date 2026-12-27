import { renderShareCard } from "@/lib/share-card";

export const alt = "A note shared with you on Jottar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderShareCard();
}
