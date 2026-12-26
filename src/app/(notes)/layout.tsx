import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { type ReactNode } from "react";

export default async function NotesLayout({
  children,
}: {
  children: ReactNode;
}) {
  const requestHeaders = await headers();
  const session = await auth.api.getSession({ headers: await requestHeaders });

  if (!session) {
    // Set by proxy.ts. The /welcome page validates it before using it.
    const path = requestHeaders.get("x-pathname");
    redirect(
      path && path !== "/"
        ? `/welcome?returnTo=${encodeURIComponent(path)}`
        : "/welcome",
    );
  }

  return <>{children}</>;
}
