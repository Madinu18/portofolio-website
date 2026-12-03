import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import FlowDiagram from "@/component/FlowDiagram";
import { readProjects } from "@/lib/projects-store";

// The admin API calls revalidatePath after every write. The interval is only a
// safety net for content files that are edited outside the admin panel.
export const revalidate = 60;

const ARTICLE_SECTIONS = [
  { key: "overview", title: "Overview" },
  { key: "problem", title: "Problem" },
  { key: "approach", title: "Approach" },
  { key: "howItWorks", title: "How it works" },
  { key: "results", title: "Results" },
];

const OUTLINE_BUTTON =
  "inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--body)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--text)] hover:text-[var(--text)]";

const ACCENT_BUTTON =
  "inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-bold text-[#0b0d0b] transition-all duration-300 hover:-translate-y-0.5 hover:opacity-90";

const IMAGE_PATTERN = /^!\[([^\]]*)\]\(([^)\s]+)\)$/;

function SectionBody({ text }) {
  const blocks = text.split(/\n{2,}/).filter((block) => block.trim());

  return (
    <div className="mt-3 space-y-4">
      {blocks.map((block, index) => {
        const match = block.trim().match(IMAGE_PATTERN);

        if (match) {
          const [, alt, src] = match;

          return (
            <figure
              key={`${src}-${index}`}
              className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
            >
              <div className="flex justify-center bg-[#0b0f14] p-3 sm:p-4">
                <Image
                  src={src}
                  alt={alt}
                  width={1600}
                  height={1080}
                  unoptimized
                  className="h-auto max-h-[560px] w-auto max-w-full rounded-lg"
                />
              </div>
              {alt ? (
                <figcaption className="border-t border-[var(--border)] px-4 py-2.5 text-xs text-[var(--body)]">
                  {alt}
                </figcaption>
              ) : null}
            </figure>
          );
        }

        return (
          <p
            key={`text-${index}`}
            className="text-base leading-relaxed text-[var(--body)]"
          >
            {block}
          </p>
        );
      })}
    </div>
  );
}

async function findProject(slug) {
  const projects = await readProjects();
  return projects.find((project) => project.slug === slug);
}

export async function generateStaticParams() {
  const projects = await readProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const project = await findProject(params.slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: `${project.title} | Muhammad Adi Nurhidayat`,
    description: project.summary,
  };
}

export default async function ProjectArticlePage({ params }) {
  const project = await findProject(params.slug);

  if (!project) {
    notFound();
  }

  const { accent } = project;

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--body)]">
      <div className="mx-auto w-full max-w-4xl px-5 py-10 sm:px-8 sm:py-16">
        <Link href="/#projects" className={OUTLINE_BUTTON}>
          <span aria-hidden="true">←</span>
          Back to projects
        </Link>

        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.18em]">
            <span
              className="rounded-full border px-3 py-1 font-semibold"
              style={{
                borderColor: `${accent}55`,
                backgroundColor: `${accent}14`,
                color: accent,
              }}
            >
              {project.year}
            </span>
            <span className="text-[var(--body)]">{project.role}</span>
          </div>

          <h1 className="mt-5 text-3xl font-bold leading-tight text-[var(--text)] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--body)] sm:text-lg">
            {project.tagline}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs text-[var(--body)]"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className={ACCENT_BUTTON}
              style={{
                borderColor: accent,
                backgroundColor: accent,
              }}
            >
              View source
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </header>

        <div className="mt-10 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
          <div className="relative aspect-[16/9] w-full">
            <Image
              src={project.cover}
              alt={`${project.title} cover`}
              fill
              priority
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          </div>
        </div>

        <article className="mt-12 space-y-10">
          {ARTICLE_SECTIONS.map(({ key, title }) => (
            <section key={key}>
              <h2 className="text-xl font-bold text-[var(--text)] sm:text-2xl">
                {title}
              </h2>
              <SectionBody text={project.sections[key]} />
            </section>
          ))}
        </article>

        <FlowDiagram diagram={project.diagram} accent={accent} />

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-8">
          <Link href="/#projects" className={OUTLINE_BUTTON}>
            <span aria-hidden="true">←</span>
            All projects
          </Link>
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className={ACCENT_BUTTON}
            style={{
              borderColor: accent,
              backgroundColor: accent,
            }}
          >
            View source
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </main>
  );
}
