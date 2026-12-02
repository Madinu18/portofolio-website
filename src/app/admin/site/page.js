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
      <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
            Homepage
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[var(--text)] sm:text-4xl">
            Homepage content
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--body)]">
            Update the profile, bio, roles, and contact links shown on the
            public homepage.
          </p>
        </div>

        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 font-mono text-xs text-[var(--accent)]">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
          />
          src/content/site.json
        </span>
      </header>

      {loadError ? (
        <p className="mt-6 rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          Failed to read site.json: {loadError}
        </p>
      ) : (
        <SiteForm site={site} />
      )}
    </main>
  );
}
