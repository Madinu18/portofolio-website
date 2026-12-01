import { NextResponse } from "next/server";

const ADMIN_COOKIE_NAME = "admin_session";
const DEFAULT_ADMIN_PASSWORD = "admin123";
const DEFAULT_ADMIN_SECRET = "portofolio-cms-development-secret";

// Middleware runs on the Edge runtime, so the HMAC is computed with Web Crypto
// instead of node:crypto. The inputs match src/lib/auth.js.
async function createSessionToken() {
  const encoder = new TextEncoder();
  const secret =
    process.env.ADMIN_SECRET || DEFAULT_ADMIN_SECRET;
  const password =
    process.env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD;

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(password)
  );

  return Array.from(new Uint8Array(signature))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) {
    return false;
  }

  let mismatch = 0;

  for (let index = 0; index < a.length; index += 1) {
    mismatch |= a.charCodeAt(index) ^ b.charCodeAt(index);
  }

  return mismatch === 0;
}

async function isAuthenticated(cookieValue) {
  if (!cookieValue) return false;
  const expected = await createSessionToken();
  return safeEqual(cookieValue, expected);
}

export async function middleware(request) {
  const { pathname } = request.nextUrl;
  const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");
  const isLoginRoute = pathname === "/admin/login";
  const isProjectsApi =
    pathname === "/api/projects" || pathname.startsWith("/api/projects/");
  const isSiteApi = pathname === "/api/site";
  const isAdminApi = isProjectsApi || isSiteApi;
  const isWriteMethod = !["GET", "HEAD", "OPTIONS"].includes(request.method);

  const requiresAdminAuth = isAdminRoute && !isLoginRoute;
  const requiresApiAuth = isAdminApi && isWriteMethod;

  if (!requiresAdminAuth && !requiresApiAuth) {
    return NextResponse.next();
  }

  const cookieValue = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const authenticated = await isAuthenticated(cookieValue);

  if (authenticated) {
    return NextResponse.next();
  }

  if (requiresApiAuth) {
    return NextResponse.json(
      { error: "Unauthorized. Please sign in to the admin panel." },
      { status: 401 }
    );
  }

  const loginUrl = request.nextUrl.clone();
  loginUrl.pathname = "/admin/login";
  loginUrl.search = "";

  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: [
    "/admin",
    "/admin/:path*",
    "/api/projects",
    "/api/projects/:path*",
  ],
};
