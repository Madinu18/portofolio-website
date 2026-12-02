import { NextResponse } from "next/server";

const ADMIN_COOKIE_NAME = "admin_session";
const DEFAULT_ADMIN_PASSWORD = "admin123";
const DEFAULT_ADMIN_SECRET = "portofolio-cms-development-secret";

// Keep this in sync with src/lib/auth.js. In production the admin panel must
// not run with the development password or secret.
function isAdminConfigured() {
  if (process.env.NODE_ENV !== "production") {
    return true;
  }

  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_SECRET);
}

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

  if (!isAdminConfigured()) {
    const message =
      "Admin access is disabled. Set the ADMIN_PASSWORD and ADMIN_SECRET environment variables.";

    if (requiresApiAuth) {
      return NextResponse.json({ error: message }, { status: 503 });
    }

    return new NextResponse(message, {
      status: 503,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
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
    "/api/site",
  ],
};
