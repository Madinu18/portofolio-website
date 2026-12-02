import Link from "next/link";

const ProjectCard = ({ project }) => {
  const { slug, title, summary, cover, repo, year, accent } = project;
  const articleUrl = `/projects/${slug}`;
  const projectAccent = accent || "var(--accent)";

  return (
    <article
      className="group/card flex h-full flex-col rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 transition-colors hover:border-[var(--project-accent)]"
      style={{ "--project-accent": projectAccent }}
    >
      <Link
        href={articleUrl}
        aria-label={`View ${title}`}
        className="relative block h-52 overflow-hidden rounded-t-xl md:h-72"
        style={{
          background: `url(${cover})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <span className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover/card:bg-black/10" />
      </Link>

      <div className="flex flex-1 flex-col rounded-b-xl px-4 py-6 text-[var(--text)]">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--project-accent)]">
          {year}
        </p>

        <h3 className="mb-2 text-xl font-semibold">
          <Link
            href={articleUrl}
            className="transition-colors hover:text-[var(--project-accent)]"
          >
            {title}
          </Link>
        </h3>

        <p className="flex-1 text-[var(--body)]">{summary}</p>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-4">
          <Link
            href={repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title} source code on GitHub`}
            className="inline-flex items-center justify-center rounded-full border border-[var(--border)] px-3.5 py-2 text-xs font-semibold text-[var(--body)] transition-colors hover:border-[var(--project-accent)] hover:text-[var(--project-accent)]"
          >
            GitHub
          </Link>

          <Link
            href={articleUrl}
            className="ml-auto inline-flex items-center gap-2 rounded-full bg-[var(--project-accent)] px-4 py-2 text-xs font-bold text-[#0b0d0b] transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90"
          >
            Read case study <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
