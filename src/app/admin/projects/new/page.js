import Link from "next/link";
import ProjectForm from "../ProjectForm";

export const metadata = {
  title: "New project | Admin",
};

export default function NewProjectPage() {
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
          New project
        </h1>
        <p className="mt-2 text-sm text-[#ADB7BE]">
          Fill in every field, then create the project. It is written to the
          shared content file and the site is revalidated immediately.
        </p>
      </header>

      <ProjectForm />
    </main>
  );
}
