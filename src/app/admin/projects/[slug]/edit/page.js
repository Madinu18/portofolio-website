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
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1bfd9c]">
            Projects
          </p>
          <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            Edit project
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-[#ADB7BE]">
            Editing{" "}
            <span className="font-mono text-[#1bfd9c]">/{project.slug}</span>.
            Saving revalidates the homepage and this article.
          </p>
        </div>

        <Link
          href={`/projects/${project.slug}`}
          target="_blank"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-sm font-semibold text-[#ADB7BE] transition-colors hover:border-white/30 hover:text-white"
        >
          View article ↗
        </Link>
      </header>

      <ProjectForm initialProject={project} />
    </main>
  );
}
