import Link from "next/link";
import { readProjects } from "@/lib/projects-store";
import DeleteProjectButton from "./DeleteProjectButton";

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

  const years = projects
    .map((project) => Number.parseInt(project.year, 10))
    .filter(Number.isFinite);
  const latestYear = years.length ? Math.max(...years) : "—";

  return (
    <main>
      <header className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
            Dashboard
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[var(--text)] sm:text-4xl">
            Projects
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--body)]">
            Manage case studies, cover images, and flow diagrams published from{" "}
            <code className="rounded-md bg-[var(--surface-2)] px-1.5 py-0.5 text-xs text-[var(--body)]">
              src/content/projects.json
            </code>
            .
          </p>
        </div>

        <Link
          href="/admin/projects/new"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-[var(--accent-ink)] transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90"
        >
          <span aria-hidden="true">+</span>
          New project
        </Link>
      </header>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--body)]/70">
            Published
          </p>
          <p className="mt-2 text-3xl font-bold text-[var(--text)]">
            {projects.length}
          </p>
          <p className="mt-1 text-xs text-[var(--body)]">
            project{projects.length === 1 ? "" : "s"} live
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--body)]/70">
            Latest year
          </p>
          <p className="mt-2 text-3xl font-bold text-[var(--text)]">{latestYear}</p>
          <p className="mt-1 text-xs text-[var(--body)]">most recent entry</p>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--body)]/70">
            Content source
          </p>
          <p className="mt-2 font-mono text-sm font-semibold text-[var(--accent)]">
            projects.json
          </p>
          <p className="mt-1 text-xs text-[var(--body)]">
            revalidated on every save
          </p>
        </div>
      </div>

      {loadError ? (
        <p
          role="alert"
          className="mt-6 rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300"
        >
          Could not read projects: {loadError}
        </p>
      ) : null}

      {!loadError && projects.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-dashed border-[var(--border)] bg-[var(--surface)] px-6 py-16 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--accent)]/30 bg-[var(--accent)]/10 text-2xl font-bold text-[var(--accent)]">
            +
          </div>
          <h2 className="mt-5 text-lg font-bold text-[var(--text)]">No projects yet</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[var(--body)]">
            Create your first case study to start building the portfolio.
          </p>
          <Link
            href="/admin/projects/new"
            className="mt-5 inline-flex rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-[var(--accent-ink)] transition-opacity hover:opacity-90"
          >
            Create project
          </Link>
        </div>
      ) : null}

      {projects.length > 0 ? (
        <ul className="mt-6 space-y-3">
          {projects.map((project) => (
            <li
              key={project.slug}
              className="group flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 transition-colors hover:border-[var(--accent)]/30 sm:flex-row sm:items-center sm:justify-between sm:p-4"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div
                  aria-hidden="true"
                  className="h-16 w-24 shrink-0 rounded-xl border border-[var(--border)] bg-cover bg-center"
                  style={{ backgroundImage: `url(${project.cover})` }}
                />

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate text-base font-semibold text-[var(--text)]">
                      {project.title}
                    </p>
                    <span className="rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                      Live
                    </span>
                  </div>

                  <p className="mt-1 truncate font-mono text-[11px] text-[var(--accent)]">
                    /projects/{project.slug}
                  </p>
                  <p className="mt-1 truncate text-xs text-[var(--body)]">
                    {project.role} · {project.year}
                    {project.tech?.length
                      ? ` · ${project.tech.slice(0, 3).join(", ")}`
                      : ""}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <Link
                  href={`/projects/${project.slug}`}
                  target="_blank"
                  className="rounded-full border border-[var(--border)] px-3.5 py-1.5 text-xs font-semibold text-[var(--body)] transition-colors hover:border-[var(--border)] hover:text-[var(--text)]"
                >
                  View
                </Link>
                <Link
                  href={`/admin/projects/${project.slug}/edit`}
                  className="rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-3.5 py-1.5 text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)]/20"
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
