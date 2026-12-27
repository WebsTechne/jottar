/* // src/lib/share-card.tsx
import { ImageResponse } from "next/og";
import {
  getSharedNoteByToken,
  getSharedNoteByUsername,
  SharedNote,
} from "./fetch/get-shared-note";

export async function renderShareCard({
  username,
  id,
  token,
  isUsername = false,
  isToken = false,
}: {
  username?: string;
  id?: string;
  token?: string;
  isUsername?: boolean;
  isToken?: boolean;
}) {
  let note: SharedNote | null;

  if (isUsername && username && id)
    note = await getSharedNoteByUsername(username, id);

  if (isToken && token) note = await getSharedNoteByToken(token);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: {note ? "start":"center"},
        justifyContent: "center",
        background: "#0a0a0a",
        color: "#fafafa",
      }}
    >
      {note ? <div style={{ fontSize: 90, fontWeight: 700, letterSpacing: -2 }}>
        {note.title}
      </div>:<div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -2 }}>
        Shared note
      </div>}
      {note?<p style={{ fontSize: 40, color: "#a1a1aa", marginTop: 16 }}>
        {note.content}
      </p>:<div style={{ fontSize: 40, color: "#a1a1aa", marginTop: 16 }}>
        A note shared with you on Jottar
      </div>}
    </div>,
    { width: 1200, height: 630 },
  );
}
 */

import { ImageResponse } from "next/og";

// Generic on purpose: no note data in the image.
export function renderShareCard() {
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
      <div style={{ fontSize: 112, fontWeight: 900, letterSpacing: -3 }}>
        Shared note
      </div>
      <div style={{ fontSize: 40, color: "#a1a1aa", marginTop: 16 }}>
        A note shared with you on Jottar
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
