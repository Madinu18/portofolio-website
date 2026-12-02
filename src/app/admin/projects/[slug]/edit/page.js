import Link from "next/link";
import { notFound } from "next/navigation";
import { readProjects } from "@/lib/projects-store";
import ProjectForm from "../../ProjectForm";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Edit project | Admin",
};

export default async function EditProjectPage({ params }) {
  const projects = await readProjects();
  const project = projects.find((item) => item.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <main>
      <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
            Projects
          </p>
          <h1 className="mt-2 text-3xl font-bold text-[var(--text)] sm:text-4xl">
            Edit project
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--body)]">
            Editing{" "}
            <span className="font-mono text-[var(--accent)]">/{project.slug}</span>.
            Saving revalidates the homepage and this article.
          </p>
        </div>

        <Link
          href={`/projects/${project.slug}`}
          target="_blank"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2.5 text-sm font-semibold text-[var(--body)] transition-colors hover:border-[var(--border)] hover:text-[var(--text)]"
        >
          View article ↗
        </Link>
      </header>

      <ProjectForm initialProject={project} />
    </main>
  );
}
