import { getSessionCookie } from "better-auth/cookies";
import { isIP } from "node:net";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PROXY_SECRET_HEADER = "x-krishihaat-proxy-secret";
const PROXY_CLIENT_IP_HEADER = "x-krishihaat-client-ip";

const getVercelClientIp = (request: NextRequest) => {
  if (process.env.VERCEL_ENV !== "production" && process.env.VERCEL_ENV !== "preview") {
    return undefined;
  }

  const ip = request.headers.get("x-forwarded-for")?.trim();

  return ip && !ip.includes(",") && isIP(ip) ? ip : undefined;
};

// Runs on the server before a /dashboard page is rendered.
// A visitor without a session cookie goes to the login page and comes back after logging in.
// This is only a quick first check: the dashboard layout confirms the real session,
// and the Express API verifies the JWT and role on every request.
export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (pathname === "/api" || pathname.startsWith("/api/")) {
    const proxySecret = process.env.API_PROXY_SHARED_SECRET?.trim();

    if (process.env.NODE_ENV === "production" && !proxySecret) {
      return NextResponse.json({ success: false, message: "API proxy is not configured." }, { status: 503 });
    }

    const requestHeaders = new Headers(request.headers);

    // Never forward client-supplied internal headers. The value below is set only
    // by this server-side Vercel Proxy before the external API rewrite runs.
    requestHeaders.delete(PROXY_SECRET_HEADER);
    requestHeaders.delete(PROXY_CLIENT_IP_HEADER);

    if (proxySecret) {
      requestHeaders.set(PROXY_SECRET_HEADER, proxySecret);

      const clientIp = getVercelClientIp(request);

      if (clientIp) {
        requestHeaders.set(PROXY_CLIENT_IP_HEADER, clientIp);
      }
    }

    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  if (pathname !== "/dashboard" && !pathname.startsWith("/dashboard/")) {
    return NextResponse.next();
  }

  const sessionCookie = getSessionCookie(request);

  if (!sessionCookie) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/login";
    loginUrl.search = "";
    loginUrl.searchParams.set("redirect", pathname + request.nextUrl.search);

    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/api/:path*", "/dashboard/:path*"],
};
