// app/favorites/page.tsx
import { pageMetadata } from "@/lib/page-metadata";
import { Metadata } from "next";
import { Suspense } from "react";
import { NotesListSkeleton } from "../notes/page.client";
import { NotesListServer } from "../notes/page.server";

export const metadata: Metadata = pageMetadata.favorites;

export default async function NotesPage() {
  return (
    <>
      <main>
        <section className="section">
          <h1 className="heading">Favorites</h1>

          <Suspense fallback={<NotesListSkeleton />}>
            <NotesListServer type="all" view="favorites" />
          </Suspense>
        </section>
      </main>
    </>
  );
}
