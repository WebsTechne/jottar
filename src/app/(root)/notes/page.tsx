// app/notes/page.tsx
import { pageMetadata } from "@/lib/page-metadata";
import { Metadata } from "next";
import { Suspense } from "react";
import { NotesListSkeleton } from "./page.client";
import { NotesListServer } from "./page.server";

export const metadata: Metadata = pageMetadata.notes;

export default async function NotesPage() {
  return (
    <>
      <main>
        <section className="section">
          <h1 className="heading">Notes</h1>

          <Suspense fallback={<NotesListSkeleton />}>
            <NotesListServer type="all" view="active" />
          </Suspense>
        </section>
      </main>
    </>
  );
}
