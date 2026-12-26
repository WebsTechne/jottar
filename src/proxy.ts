// vibe coded
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  // Copy the requested path + query into a request header so server
  // components and layouts (which can't see the URL) can read it.
  const url = request.nextUrl.clone();
  url.searchParams.delete("_rsc"); // Next's internal navigation param

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", url.pathname + url.search);

  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  // Skip API routes, Next internals and static files (anything with a dot).
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
