import { pageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import { SignUpClient } from "./sign-up.client";

export const metadata: Metadata = pageMetadata.signUp;

export default function Page() {
  return <SignUpClient />;
}
