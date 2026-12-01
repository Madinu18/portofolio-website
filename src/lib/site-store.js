import { promises as fs } from "node:fs";
import path from "node:path";

const SITE_FILE = path.join(process.cwd(), "src", "content", "site.json");

function asString(value) {
  return typeof value === "string" ? value.trim() : "";
}

export async function readSite() {
  const raw = await fs.readFile(SITE_FILE, "utf8");
  return JSON.parse(raw);
}

export function validateSite(input) {
  if (!input || typeof input !== "object") {
    throw new Error("Invalid site payload.");
  }

  const name = asString(input.name);
  const greeting = asString(input.greeting);
  const tagline = asString(input.tagline);
  const bio = asString(input.bio);
  const photo = asString(input.photo);
  const linkedin = asString(input.linkedin);
  const github = asString(input.github);

  const roles = Array.isArray(input.roles)
    ? input.roles.map(asString).filter(Boolean)
    : [];

  if (!name) {
    throw new Error("Name is required.");
  }

  if (!greeting) {
    throw new Error("Greeting is required.");
  }

  if (roles.length === 0) {
    throw new Error("At least one role is required.");
  }

  if (!photo) {
    throw new Error("Photo path is required.");
  }

  return { name, greeting, tagline, roles, bio, photo, linkedin, github };
}

export async function writeSite(site) {
  const tmpFile = `${SITE_FILE}.tmp`;
  await fs.writeFile(tmpFile, `${JSON.stringify(site, null, 2)}\n`, "utf8");
  await fs.rename(tmpFile, SITE_FILE);
}
