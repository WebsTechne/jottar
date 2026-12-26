import { getSafeReturnTo } from "@/lib/helpers/return-to";
import PageContent from "./page-content";

export default async function WelcomePage({
  searchParams,
}: {
  searchParams: Promise<{ returnTo?: string | string[] }>;
}) {
  const { returnTo } = await searchParams;

  return <PageContent returnTo={getSafeReturnTo(returnTo)} />;
}
