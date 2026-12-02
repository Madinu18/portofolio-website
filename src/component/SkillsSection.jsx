import Image from "next/image";
import { skillGroups } from "@/data/skills";

const SkillChip = ({ name, src }) => (
  <li className="group flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] py-2 pl-2 pr-4 transition-all duration-300 hover:border-[var(--accent)]/60 hover:shadow-[0_0_30px_var(--accent-soft)]">
    <span className="flex h-9 w-9 items-center justify-center">
      <Image
        src={src}
        alt=""
        width={36}
        height={36}
        unoptimized={src.endsWith(".svg")}
        className="h-6 w-6 object-contain"
      />
    </span>
    <span className="whitespace-nowrap text-sm text-[var(--body)] transition-colors group-hover:text-[var(--text)]">
      {name}
    </span>
  </li>
);

const SkillsSection = () => {
  return (
    <section
      className="mb-10 scroll-mt-24 rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
      id="skills"
    >
      <div className="p-6 text-center sm:p-10">
        <h2 className="mb-8 text-2xl font-extrabold text-[var(--text)] sm:text-4xl">
          SKILLS
        </h2>

        <div className="space-y-6 text-left">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--body)]/80">
                {group.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <SkillChip key={item.name} {...item} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
