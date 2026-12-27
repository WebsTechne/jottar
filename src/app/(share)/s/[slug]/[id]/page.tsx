import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSharedNoteByUsername } from "@/lib/fetch/get-shared-note";
import { buildSharedMetadata } from "@/lib/shared-note-metadata";
import { SharedNoteClient } from "../page.client";

type Props = { params: Promise<{ slug: string; id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug: username, id } = await params;
  return buildSharedMetadata(await getSharedNoteByUsername(username, id));
}

export default async function SharedNotePage({ params }: Props) {
  const { slug: username, id } = await params;
  const note = await getSharedNoteByUsername(username, id);
  if (!note) return notFound();

  return <SharedNoteClient note={note} />;
}
