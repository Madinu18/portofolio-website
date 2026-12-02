import path from "node:path";

// Content lives inside the repository by default. Hosting providers with a
// read-only bundle (e.g. Vercel) can point CONTENT_DIR at a writable volume.
export const CONTENT_DIR = process.env.CONTENT_DIR
  ? path.resolve(process.env.CONTENT_DIR)
  : path.join(process.cwd(), "src", "content");

export function contentFile(name) {
  return path.join(CONTENT_DIR, name);
}

export function toWriteError(error, label) {
  const code = error?.code;

  if (code === "EROFS" || code === "EACCES" || code === "EPERM") {
    return new Error(
      `Cannot write ${label} (${code}). The content directory is not writable. ` +
        "Use a host with a persistent filesystem or set CONTENT_DIR to a writable directory."
    );
  }

  return error;
}
