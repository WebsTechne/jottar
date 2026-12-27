import { pageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import { SignInClient } from "./sign-in.client";

export const metadata: Metadata = pageMetadata.signIn;

export default function Page() {
  return <SignInClient />;
}
