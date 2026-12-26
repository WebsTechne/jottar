import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import { SharedNoteClient } from "../page.client";

interface SharedPageProps {
  params: Promise<{
    slug: string;
    id: string;
  }>;
}

export default async function SharedNotePage({ params }: SharedPageProps) {
  const { slug, id } = await params;

  const note = await prisma.note.findFirst({
    where: {
      shareable: true,
      shareLinkType: "USERNAME",
      id,
      user: { username: slug },
      trashedAt: null,
    },
    select: {
      archived: true,
      allowCopy: true,
      content: true,
      shareable: true,
      shareLinkType: true,
      shareToken: true,
      title: true,
      trashedAt: true,
      updatedAt: true,
      user: {
        select: { displayUsername: true, name: true, image: true },
      },
    },
  });

  if (!note) return notFound();

  return <SharedNoteClient note={note} />;
}
