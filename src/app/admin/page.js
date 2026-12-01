import Link from "next/link";
import { readProjects } from "@/lib/projects-store";
import DeleteProjectButton from "./DeleteProjectButton";
import LogoutButton from "./LogoutButton";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Projects | Admin",
};

export default async function AdminPage() {
  let projects = [];
  let loadError = "";

  try {
    projects = await readProjects();
  } catch (error) {
    loadError = error.message;
  }

  return (
    <main>
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1bfd9c]">
            Admin
          </p>
          <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            Projects
          </h1>
          <p className="mt-2 text-sm text-[#ADB7BE]">
            {projects.length} project{projects.length === 1 ? "" : "s"} published
            from{" "}
            <code className="rounded bg-[#161617] px-1.5 py-0.5 text-xs text-white/80">
              src/content/projects.json
            </code>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/admin/site"
            className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-[#ADB7BE] transition-colors hover:border-white/40 hover:text-white"
          >
            Homepage content
          </Link>
          <Link
            href="/"
            className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-[#ADB7BE] transition-colors hover:border-white/40 hover:text-white"
          >
            View site
          </Link>
          <LogoutButton />
          <Link
            href="/admin/projects/new"
            className="rounded-full bg-[#1bfd9c] px-4 py-2 text-sm font-semibold text-[#191A19] transition-opacity hover:opacity-90"
          >
            + New project
          </Link>
        </div>
      </header>

      {loadError ? (
        <p
          role="alert"
          className="mt-8 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300"
        >
          Could not read projects: {loadError}
        </p>
      ) : null}

      {!loadError && projects.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-white/15 bg-[#161617] px-6 py-12 text-center">
          <p className="text-sm text-[#ADB7BE]">No projects yet.</p>
          <Link
            href="/admin/projects/new"
            className="mt-4 inline-block rounded-full bg-[#1bfd9c] px-4 py-2 text-sm font-semibold text-[#191A19]"
          >
            Create the first project
          </Link>
        </div>
      ) : null}

      {projects.length > 0 ? (
        <ul className="mt-8 space-y-3">
          {projects.map((project) => (
            <li
              key={project.slug}
              className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#161617] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
            >
              <div className="min-w-0">
                <p className="truncate text-base font-semibold text-white">
                  {project.title}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#ADB7BE]">
                  <span className="font-mono text-[#1bfd9c]">
                    /{project.slug}
                  </span>
                  <span aria-hidden="true">•</span>
                  <span>{project.year}</span>
                  <span aria-hidden="true">•</span>
                  <span className="truncate">{project.role}</span>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <Link
                  href={`/projects/${project.slug}`}
                  target="_blank"
                  className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-[#ADB7BE] transition-colors hover:border-white/40 hover:text-white"
                >
                  View
                </Link>
                <Link
                  href={`/admin/projects/${project.slug}/edit`}
                  className="rounded-full border border-[#1bfd9c]/50 bg-[#1bfd9c]/10 px-3.5 py-1.5 text-xs font-semibold text-[#1bfd9c] transition-colors hover:bg-[#1bfd9c]/20"
                >
                  Edit
                </Link>
                <DeleteProjectButton
                  slug={project.slug}
                  title={project.title}
                />
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </main>
  );
}
