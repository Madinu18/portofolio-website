import Link from "next/link";
import { readSite } from "@/lib/site-store";
import SiteForm from "./SiteForm";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Site settings | Admin",
};

export default async function AdminSitePage() {
  let site = null;
  let loadError = "";

  try {
    site = await readSite();
  } catch (error) {
    loadError = error.message;
  }

  return (
    <main>
      <header>
        <Link
          href="/admin"
          className="text-sm text-[#ADB7BE] transition-colors hover:text-white"
        >
          ← Back to projects
        </Link>
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#1bfd9c]">
          Admin
        </p>
        <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
          Homepage content
        </h1>
        <p className="mt-2 text-sm text-[#ADB7BE]">
          Edits are saved to{" "}
          <code className="rounded bg-[#161617] px-1.5 py-0.5 text-xs text-white/80">
            src/content/site.json
          </code>{" "}
          and shown on the homepage immediately.
        </p>
      </header>

      {loadError ? (
        <p className="mt-6 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          Failed to read site.json: {loadError}
        </p>
      ) : (
        <SiteForm site={site} />
      )}
    </main>
  );
}
