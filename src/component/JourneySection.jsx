import { education, experience } from "@/data/journey";

const TimelineItem = ({ item }) => (
  <li className="relative">
    <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full bg-[var(--accent)] ring-4 ring-[var(--surface)]" />

    {item.period ? (
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
        {item.period}
      </p>
    ) : null}

    <h4 className="mt-1 text-base font-semibold text-[var(--text)]">
      {item.role}
    </h4>
    <p className="text-sm text-[var(--body)]">{item.organization}</p>

    {item.location ? (
      <p className="mt-1 text-xs text-[var(--body)]/80">{item.location}</p>
    ) : null}

    {item.expertise?.length ? (
      <ul className="mt-3 flex list-none flex-wrap gap-1.5">
        {item.expertise.map((skill) => (
          <li
            key={skill}
            className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 text-[11px] font-medium text-[var(--body)]"
          >
            {skill}
          </li>
        ))}
      </ul>
    ) : null}

    {item.description ? (
      <p className="mt-2 text-sm leading-6 text-[var(--body)]">
        {item.description}
      </p>
    ) : null}
  </li>
);

const TimelineCard = ({ title, items }) => (
  <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
    <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
      {title}
    </h3>

    <ol className="mt-6 list-none space-y-7 border-l border-[var(--border)] pl-5">
      {items.map((item) => (
        <TimelineItem
          key={`${item.role}-${item.organization}`}
          item={item}
        />
      ))}
    </ol>
  </div>
);

const JourneySection = () => {
  return (
    <section className="mb-10 scroll-mt-24" id="journey">
      <h2 className="mb-6 text-center text-2xl font-extrabold text-[var(--text)] sm:text-4xl">
        JOURNEY
      </h2>

      <div className="grid items-start gap-6 md:grid-cols-2">
        <TimelineCard title="Experience" items={experience} />
        <TimelineCard title="Education" items={education} />
      </div>
    </section>
  );
};

export default JourneySection;
