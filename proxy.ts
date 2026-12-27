import { NextResponse, type NextRequest } from "next/server";
import { isPreviewDeployment } from "@/lib/cms/deployment";
export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (/^\/(?:id\/)?demos\/kopi-rute(?:\/|$)/.test(path))
    return new NextResponse("Not found", {
      status: 404,
      headers: { "X-Robots-Tag": "noindex, nofollow" },
    });
  if (
    path === "/id/dashboard" ||
    path.startsWith("/id/dashboard/") ||
    path.startsWith("/id/api/")
  )
    return NextResponse.redirect(new URL(path.slice(3), request.url));
  const locale = path === "/id" || path.startsWith("/id/") ? "id" : "en";
  if (path === "/" && request.cookies.get("portfolio_language")?.value === "id")
    return NextResponse.redirect(new URL("/id", request.url));
  const headers = new Headers(request.headers);
  headers.set("x-portfolio-locale", locale);
  // Keep locale selection on the original request. Internal routing for /id
  // is handled by Next config rewrites, so the proxy is not run again at /.
  const response = NextResponse.next({ request: { headers } });
  response.headers.set("Content-Language", locale);
  if (isPreviewDeployment())
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}
export const config = { matcher: ["/((?!api|_next|.*\\..*).*)"] };
