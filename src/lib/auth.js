import crypto from "node:crypto";

export const ADMIN_COOKIE_NAME = "admin_session";
export const SESSION_MAX_AGE = 60 * 60 * 8;

export const DEFAULT_ADMIN_PASSWORD = "admin123";

const DEFAULT_ADMIN_SECRET = "portofolio-cms-development-secret";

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
