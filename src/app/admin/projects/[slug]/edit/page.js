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
      <Link
        href="/admin"
        className="inline-flex items-center gap-2 text-sm text-[#ADB7BE] transition-colors hover:text-white"
      >
        <span aria-hidden="true">←</span>
        Back to projects
      </Link>

      <header className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1bfd9c]">
          Admin
        </p>
        <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
          Edit project
        </h1>
        <p className="mt-2 text-sm text-[#ADB7BE]">
          Editing{" "}
          <span className="font-mono text-white/80">/{project.slug}</span>. Saving
          will revalidate the home page and this project article.
        </p>
      </header>

      <ProjectForm initialProject={project} />
    </main>
  );
}
