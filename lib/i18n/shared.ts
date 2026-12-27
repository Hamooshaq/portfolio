export type Locale = "en" | "id";
// The legacy public portfolio redirects to this verified owner-controlled domain.
// Set NEXT_PUBLIC_SITE_ORIGIN to the approved public host before building if it changes.
export const primaryOrigin = new URL(
  process.env.NEXT_PUBLIC_SITE_ORIGIN || "https://mohammad-dev.vercel.app",
).origin;
export function localePath(path: string, locale: Locale) {
  if (
    !path.startsWith("/") ||
    path.startsWith("//") ||
    path.startsWith("/api/") ||
    path.startsWith("/dashboard")
  )
    return path;
  const bare = path.replace(/^\/id(?=\/|$)/, "") || "/";
  return locale === "id" ? "/id" + (bare === "/" ? "" : bare) : bare;
}
