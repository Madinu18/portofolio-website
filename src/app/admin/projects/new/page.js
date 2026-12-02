import ProjectForm from "../ProjectForm";

export const metadata = {
  title: "New project | Admin",
};

export default function NewProjectPage() {
  return (
    <main>
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
          Projects
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--text)] sm:text-4xl">
          New project
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--body)]">
          Create a new case study with its cover, article sections, and flow
          diagram.
        </p>
      </header>

      <ProjectForm />
    </main>
  );
}
