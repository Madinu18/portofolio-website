import { promises as fs } from "node:fs";
import path from "node:path";
import { contentFile, toWriteError } from "@/lib/content-paths";

const SITE_FILE = contentFile("site.json");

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
  const whatsapp = asString(input.whatsapp);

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

  return {
    name,
    greeting,
    roles,
    tagline,
    bio,
    photo,
    linkedin,
    github,
    whatsapp,
  };
}

export async function writeSite(site) {
  const tempFile = `${SITE_FILE}.${process.pid}.${Date.now()}.${Math.random()
    .toString(16)
    .slice(2)}.tmp`;
  const payload = `${JSON.stringify(site, null, 2)}\n`;

  try {
    await fs.mkdir(path.dirname(SITE_FILE), { recursive: true });
    await fs.writeFile(tempFile, payload, "utf8");
    await fs.rename(tempFile, SITE_FILE);
  } catch (error) {
    await fs.rm(tempFile, { force: true }).catch(() => {});
    throw toWriteError(error, "site.json");
  }
}
