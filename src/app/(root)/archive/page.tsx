// app/archive/page.tsx
import { pageMetadata } from "@/lib/page-metadata";
import { Metadata } from "next";
import { Suspense } from "react";
import { NotesListSkeleton } from "../notes/page.client";
import { NotesListServer } from "../notes/page.server";

export const metadata: Metadata = pageMetadata.archive;

export default async function NotesPage() {
  return (
    <>
      <main>
        <section className="section">
          <h1 className="heading">Archive</h1>

          <Suspense fallback={<NotesListSkeleton />}>
            <NotesListServer type="all" view="archived" />
          </Suspense>
        </section>
      </main>
    </>
  );
}
