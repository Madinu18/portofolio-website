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
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1bfd9c]">
            Homepage
          </p>
          <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            Homepage content
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[#ADB7BE]">
            Update the profile, bio, roles, and contact links shown on the
            public homepage.
          </p>
        </div>

        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-[#0e1311] px-3.5 py-2 font-mono text-xs text-[#1bfd9c]">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[#1bfd9c]"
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
