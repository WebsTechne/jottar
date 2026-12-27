// app/folders/page.tsx
import { MenuButton } from "@/components/menu-button";
import { auth } from "@/lib/auth";
import { pageMetadata } from "@/lib/page-metadata";
import { Metadata } from "next";
import { headers } from "next/headers";
import { Suspense } from "react";
import { FolderHeader } from "./folder-header";
import { NewFolderLink } from "./new-folder-link";
import { FoldersListSkeleton } from "./page.client";
import { FoldersListServer } from "./page.server";

export const metadata: Metadata = pageMetadata.notes;

export default async function NotesPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  return (
    <>
      <main className="mx-auto w-full max-w-400">
        <FolderHeader session={session}>
          <NewFolderLink />

          <MenuButton
            session={session}
            returnTo={encodeURIComponent("/folders")}
          />
        </FolderHeader>

        <section className="section">
          <h1 className="heading">Folders</h1>

          <Suspense fallback={<FoldersListSkeleton />}>
            <FoldersListServer />
          </Suspense>
        </section>
      </main>
    </>
  );
}
