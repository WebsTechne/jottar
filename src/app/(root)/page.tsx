// app/page.tsx
import { Skeleton } from "@/components/ui/skeleton";
import { pageMetadata } from "@/lib/page-metadata";
import { ArrowUpRight03Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { FoldersOverviewServer } from "../folders/page.server";
import { NotesListSkeleton } from "./notes/page.client";
import { NotesListServer } from "./notes/page.server";

export const metadata: Metadata = pageMetadata.home;

export default async function Page() {
  const widths = [144.34, 160.13, 92.55, 120.31];

  return (
    <>
      <main>
        <section className="section">
          <h1 className="heading">Notes</h1>

          <Suspense fallback={<NotesListSkeleton />}>
            <NotesListServer type="overview" view="active" />
          </Suspense>

          <div className="footing">
            <Link
              href="/notes"
              className="flex items-center gap-1 hover:underline"
            >
              View all notes
              <HugeiconsIcon icon={ArrowUpRight03Icon} size={16} />
            </Link>
          </div>
        </section>

        {/* Folders */}
        <section className="section">
          <h1 className="heading">Folders</h1>

          <Suspense
            fallback={
              <div className="wrap-flex">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="supports-[corner-shape:squircle]:squircle-card relative h-10.5 overflow-clip rounded-xl border"
                    style={{ width: widths[i] }}
                  >
                    <Skeleton className="supports-[corner-shape:squircle]:squircle-card size-full rounded-[inherit]" />
                  </div>
                ))}
              </div>
            }
          >
            <FoldersOverviewServer />
          </Suspense>

          <div className="footing">
            <Link
              href="/folders"
              className="flex items-center gap-1 hover:underline"
            >
              View all folders
              <HugeiconsIcon icon={ArrowUpRight03Icon} size={16} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
