import { cache } from "react";
import type { ShareLinkType } from "@prisma/client";
import prisma from "@/lib/prisma";

export type SharedNote = {
  title: string | null;
  content: string;
  allowCopy: boolean;
  shareLinkType: ShareLinkType;
  updatedAt: Date;
  // Only username links carry owner info. Anonymous (token) links never load it.
  user?: {
    displayUsername: string | null;
    name: string | null;
    image: string | null;
  };
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const TOKEN = /^[A-Za-z0-9]{8}$/; // generateToken() makes 8 characters

const noteSelect = {
  title: true,
  content: true,
  allowCopy: true,
  shareLinkType: true,
  updatedAt: true,
} as const;

// cache() lets generateMetadata and the page share one query per request.
export const getSharedNoteByToken = cache(
  async (token: string): Promise<SharedNote | null> => {
    if (!TOKEN.test(token)) return null;

    return prisma.note.findFirst({
      where: {
        shareable: true,
        shareLinkType: "TOKEN",
        shareToken: token,
        trashedAt: null,
      },
      select: noteSelect,
    });
  },
);

export const getSharedNoteByUsername = cache(
  async (username: string, id: string): Promise<SharedNote | null> => {
    if (!UUID.test(id)) return null; // a malformed id would make Prisma throw

    return prisma.note.findFirst({
      where: {
        shareable: true,
        shareLinkType: "USERNAME",
        id,
        user: { username },
        trashedAt: null,
      },
      select: {
        ...noteSelect,
        user: { select: { displayUsername: true, name: true, image: true } },
      },
    });
  },
);
