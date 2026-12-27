import { getSafeReturnTo } from "@/lib/helpers/return-to";
import { pageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import PageContent from "./page-content";

export const metadata: Metadata = pageMetadata.welcome;

export default async function WelcomePage({
  searchParams,
}: {
  searchParams: Promise<{ returnTo?: string | string[] }>;
}) {
  const { returnTo } = await searchParams;

  return <PageContent returnTo={getSafeReturnTo(returnTo)} />;
}
