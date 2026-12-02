import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  isAdminConfigured,
  sessionCookieOptions,
  verifyAdminPassword,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOGIN_ATTEMPTS = 5;

// Best-effort, per-instance protection against password brute forcing.
const loginAttempts = new Map();

function getClientKey(request) {
  const forwarded = request.headers.get("x-forwarded-for");

  if (forwarded) {
    return forwarded.split(",")[0].trim() || "unknown";
  }

  return request.headers.get("x-real-ip") || "unknown";
}

function pruneExpired(now) {
  if (loginAttempts.size < 500) return;

  for (const [key, record] of loginAttempts) {
    if (now >= record.resetAt) {
      loginAttempts.delete(key);
    }
  }
}

function getAttemptRecord(key, now) {
  pruneExpired(now);

  const existing = loginAttempts.get(key);

  if (existing && now < existing.resetAt) {
    return existing;
  }

  const record = { count: 0, resetAt: now + LOGIN_WINDOW_MS };
  loginAttempts.set(key, record);
  return record;
}

export async function POST(request) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      {
        error:
          "Admin access is disabled. Set the ADMIN_PASSWORD and ADMIN_SECRET environment variables.",
      },
      { status: 503 }
    );
  }

  const now = Date.now();
  const clientKey = getClientKey(request);
  const attempts = getAttemptRecord(clientKey, now);

  if (attempts.count >= MAX_LOGIN_ATTEMPTS) {
    const retryAfter = Math.max(1, Math.ceil((attempts.resetAt - now) / 1000));

    return NextResponse.json(
      { error: "Too many sign-in attempts. Please try again later." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } }
    );
  }

  let body = null;

  try {
    body = await request.json();
  } catch {
    body = null;
  }

  const password = typeof body?.password === "string" ? body.password : "";

  if (!verifyAdminPassword(password)) {
    attempts.count += 1;

    return NextResponse.json(
      { error: "Incorrect password. Please try again." },
      {
        status: 401,
        headers: {
          "X-RateLimit-Remaining": String(
            Math.max(0, MAX_LOGIN_ATTEMPTS - attempts.count)
          ),
        },
      }
    );
  }

  loginAttempts.delete(clientKey);

  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: createSessionToken(),
    ...sessionCookieOptions(),
  });

  return response;
}
