import { papers, patents } from "@/data/publications";

const PublicationsSection = () => {
  return (
    <section className="mb-10 scroll-mt-24" id="papers">
      <h2 className="mb-6 text-center text-2xl font-extrabold text-[var(--text)] sm:text-4xl">
        PUBLICATIONS &amp; PATENTS
      </h2>

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Papers
          </h3>

          <ul className="mt-5 list-none space-y-4">
            {papers.map((paper) => (
              <li
                key={paper.url}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                    {paper.year}
                  </span>
                  <span className="text-[11px] text-[var(--body)]/80">
                    {paper.venue}
                  </span>
                </div>

                <h4 className="mt-2 text-sm font-semibold leading-6 text-[var(--text)]">
                  {paper.title}
                </h4>
                <p className="mt-1 text-xs leading-5 text-[var(--body)]">
                  {paper.authors}
                </p>

                <a
                  href={paper.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] transition-opacity hover:opacity-80"
                >
                  Read paper <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Patents
          </h3>

          <div className="mt-5 space-y-4">
            {patents.map((patent) => (
              <div
                key={patent.number}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                    {patent.type}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--body)]/80">
                    {patent.number}
                  </span>
                  {patent.announcement ? (
                    <span className="text-[11px] text-[var(--body)]/80">
                      · {patent.announcement}
                    </span>
                  ) : null}
                  <span className="text-[11px] text-[var(--body)]/80">
                    · {patent.year}
                  </span>
                </div>

                <h4 className="mt-3 text-sm font-semibold leading-6 text-[var(--text)]">
                  {patent.title}
                </h4>
                <p className="mt-1 text-xs leading-5 text-[var(--body)]">
                  {patent.applicant} · {patent.status}
                </p>
                <p className="mt-2 text-xs leading-5 text-[var(--body)]">
                  {patent.description}
                </p>

                {patent.url ? (
                  <a
                    href={patent.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] transition-opacity hover:opacity-80"
                  >
                    View patent <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PublicationsSection;
