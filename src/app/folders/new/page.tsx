import { auth } from "@/lib/auth";
import { pageMetadata } from "@/lib/page-metadata";
import { Metadata } from "next";
import { headers } from "next/headers";
import { NewFolderClient } from "./page.client";

export const metadata: Metadata = pageMetadata.newFolder;

export default async function NewFolderPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  return (
    <>
      {/*<section className="section">
        <h1 className="heading">New folder</h1>
      </section>*/}

      <NewFolderClient session={session} />
    </>
  );
}
