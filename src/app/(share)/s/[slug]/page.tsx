import type { Metadata } from "next";
import { Prisma } from "@prisma/client";
import { notFound } from "next/navigation";
import { getSharedNoteByToken } from "@/lib/fetch/get-shared-note";
import { buildSharedMetadata } from "@/lib/shared-note-metadata";
import { SharedNoteClient } from "./page.client";

type Props = { params: Promise<{ slug: string }> };

type BaseSharedNote = Prisma.NoteGetPayload<{
  select: {
    allowCopy: true;
    content: true;
    shareLinkType: true;
    title: true;
    updatedAt: true;
  };
}>;

export type SharedNote = BaseSharedNote & {
  user?: {
    displayUsername: string | null;
    name: string | null;
    image: string | null;
  } | null;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return buildSharedMetadata(await getSharedNoteByToken(slug));
}

export default async function SharedNotePage({ params }: Props) {
  const { slug } = await params;
  const note = await getSharedNoteByToken(slug);
  if (!note) return notFound();

  return <SharedNoteClient note={note} />;
}
