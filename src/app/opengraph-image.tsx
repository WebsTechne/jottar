import { QuillWrite01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { ImageResponse } from "next/og";

export const alt = "Jottar — Jot things down";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#0a0a0a",
        color: "#fafafa",
      }}
    >
      <div
        style={{
          fontSize: 128,
          fontWeight: 900,
          display: "flex",
          gap: 3,
          alignItems: "center",
          letterSpacing: -3,
        }}
      >
        <HugeiconsIcon
          icon={QuillWrite01Icon}
          strokeWidth={2}
          style={{ height: 24, width: 24 }}
        />
        Jottar
      </div>
      <div style={{ fontSize: 40, color: "#a1a1aa", marginTop: 16 }}>
        Jot things down as they come.
      </div>
    </div>,
    { ...size },
  );
}
