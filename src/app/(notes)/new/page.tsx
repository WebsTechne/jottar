import { pageMetadata } from "@/lib/page-metadata";
import { Metadata } from "next";
import NewNotePage from "./page.client";

export const metadata: Metadata = pageMetadata.newNote;

export default function Page() {
  return <NewNotePage />;
}
