import crypto from "node:crypto";

export const ADMIN_COOKIE_NAME = "admin_session";
export const SESSION_MAX_AGE = 60 * 60 * 8;

const DEFAULT_ADMIN_PASSWORD = "admin123";
const DEFAULT_ADMIN_SECRET = "portofolio-cms-development-secret";

function isProduction() {
  return process.env.NODE_ENV === "production";
}

export function isAdminConfigured() {
  if (!isProduction()) {
    return true;
  }

  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_SECRET);
}

export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || DEFAULT_ADMIN_PASSWORD;
}

function getAdminSecret() {
  return process.env.ADMIN_SECRET || DEFAULT_ADMIN_SECRET;
}

export function createSessionToken() {
  return crypto
    .createHmac("sha256", getAdminSecret())
    .update(getAdminPassword())
    .digest("hex");
}

export function verifyAdminPassword(candidate) {
  if (typeof candidate !== "string" || candidate.length === 0) {
    return false;
  }

  const received = crypto.createHash("sha256").update(candidate).digest();
  const expected = crypto
    .createHash("sha256")
    .update(getAdminPassword())
    .digest();

  return crypto.timingSafeEqual(received, expected);
}

export function isAuthenticated(cookieValue) {
  if (typeof cookieValue !== "string" || cookieValue.length === 0) {
    return false;
  }

  const expected = createSessionToken();
  const received = Buffer.from(cookieValue, "utf8");
  const expectedBuffer = Buffer.from(expected, "utf8");

  if (received.length !== expectedBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(received, expectedBuffer);
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: isProduction(),
    maxAge: SESSION_MAX_AGE,
  };
}
