import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth-token";

const PUBLIC_PATHS = ["/", "/login", "/register"];
const PUBLIC_API = [
  "/api/v1/auth/login",
  "/api/v1/auth/register",
  "/api/v1/auth/logout",
  "/api/webhooks/whatsapp",
  "/api/webhooks/razorpay",
];

const PROTECTED_PREFIXES = [
  "/dashboard",
  "/bookings",
  "/products",
  "/inventory",
  "/payments",
  "/knowledge-base",
  "/whatsapp",
  "/settings",
  "/receipts",
  "/coming-soon",
];

function isProtectedPage(pathname: string) {
  return PROTECTED_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

function isProtectedApi(pathname: string) {
  return pathname.startsWith("/api/v1/") && !PUBLIC_API.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

async function hasValidSession(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return false;
  return (await verifySessionToken(token)) !== null;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/brand") ||
    pathname.startsWith("/favicon") ||
    pathname === "/site.webmanifest" ||
    pathname.match(/\.(svg|png|jpg|jpeg|gif|webp|ico|webmanifest)$/)
  ) {
    return NextResponse.next();
  }

  const authed = await hasValidSession(request);

  if ((pathname === "/login" || pathname === "/register") && authed) {
    const next = request.nextUrl.searchParams.get("next") || "/dashboard";
    return NextResponse.redirect(new URL(next, request.url));
  }

  if (PUBLIC_PATHS.includes(pathname)) {
    return NextResponse.next();
  }

  if (isProtectedPage(pathname) || isProtectedApi(pathname)) {
    if (!authed) {
      if (pathname.startsWith("/api/")) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("next", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
