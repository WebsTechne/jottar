import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import { SharedNoteClient } from "./page.client";
import { Prisma } from "@prisma/client";

interface SharedPageProps {
  params: {
    token: string;
  };
}

type BaseSharedNote = Prisma.NoteGetPayload<{
  select: {
    archived: true;
    allowCopy: true;
    content: true;
    shareable: true;
    shareLinkType: true;
    shareToken: true;
    title: true;
    trashedAt: true;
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

export default async function SharedNotePage({ params }: SharedPageProps) {
  const awaitedParams = await params;
  const token = awaitedParams.token;

  //   const session = await auth.api.getSession({ headers: await headers() });
  //
  //   if (!session) {
  //     return notFound();
  //   }

  const note = await prisma.note.findFirst({
    where: {
      shareable: true,
      shareLinkType: "TOKEN",
      shareToken: token,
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
    },
  });

  if (!note) return notFound();

  return <SharedNoteClient note={note} />;
}
