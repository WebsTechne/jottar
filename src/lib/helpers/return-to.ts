// vibe coded
const BASE = "https://returnto.invalid";
const MAX_LENGTH = 2048;

// Pages you never want to send someone back to (avoids redirect loops).
const BLOCKED_PATHS = ["/welcome"];

/**
 * Turns an untrusted `returnTo` value into a same-site path that is safe to
 * redirect to after sign-in. Anything else gives `fallback`.
 *
 * Rather than pattern-matching tricks like "//evil.com" or "/\evil.com", we let
 * the URL parser (the same rules browsers use) resolve the value against a dummy
 * origin, and only accept it if it stays on that origin.
 */
function getSafeReturnTo(
  value: string | string[] | null | undefined,
  fallback = "/",
): string {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw || raw.length > MAX_LENGTH || !raw.startsWith("/")) return fallback;

  let url: URL;
  try {
    url = new URL(raw, BASE);
  } catch {
    return fallback;
  }
  if (url.origin !== BASE) return fallback;

  const { pathname } = url;
  const blocked = BLOCKED_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
  if (blocked) return fallback;

  return pathname + url.search + url.hash;
}

export { getSafeReturnTo };
