/**
 * "Where to go after signing in". The address comes from the URL, so it is untrusted:
 * only paths inside this site, and only the sections listed below, are accepted.
 * Anything else (https://evil.com, //evil.com, /\evil.com, /admin, …) is ignored.
 */
const ALLOWED_PREFIXES = ["/opportunities", "/my-applications"];

/** Name of the short-lived cookie that remembers "next" while the person confirms their email. */
export const NEXT_COOKIE = "post-auth-next";

export function safeNext(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const path = value.trim();
  if (path.length === 0 || path.length > 300) return null;
  if (!path.startsWith("/") || path.startsWith("//")) return null;
  if (/[\\\u0000-\u001f\u007f]/.test(path)) return null; // backslashes and control characters

  const pathname = path.split(/[?#]/)[0];
  const allowed = ALLOWED_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  return allowed ? path : null;
}
