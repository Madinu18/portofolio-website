"use client";
import React, { useState } from "react";
import Image from "next/image";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { allSkills, skillGroups } from "@/data/skills";

const SkillChip = ({ name, src }) => (
  <div className="group mr-3 flex shrink-0 items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] py-2 pl-2 pr-4 transition-all duration-300 hover:border-[var(--accent)]/60 hover:shadow-[0_0_30px_var(--accent-soft)]">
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
  </div>
);

const SkillsSection = () => {
  const [expanded, setExpanded] = useState(false);

  const rows = [
    allSkills.filter((_, index) => index % 2 === 0),
    allSkills.filter((_, index) => index % 2 === 1),
  ];

  return (
    <section
      className="mb-10 scroll-mt-24 rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
      id="skills"
    >
      <div className="p-6 text-center sm:p-10">
        <h2 className="mb-6 text-2xl font-extrabold text-[var(--text)] sm:text-4xl">
          SKILLS
        </h2>

        <div className="mb-6 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-4 py-2 text-sm text-[var(--body)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]"
          >
            {expanded ? "Show less" : `View all ${allSkills.length}`}
            <ChevronDownIcon
              className={`h-4 w-4 transition-transform duration-300 ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {expanded ? (
          <div className="space-y-6 text-left">
            {skillGroups.map((group) => (
              <div key={group.title}>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--body)]/80">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-y-2">
                  {group.items.map((item) => (
                    <SkillChip key={item.name} {...item} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="oc-marquee-viewport relative -mx-6 space-y-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] sm:-mx-10">
            {rows.map((row, rowIndex) => (
              <div
                key={rowIndex}
                className={`oc-marquee ${
                  rowIndex === 1 ? "oc-marquee-reverse" : ""
                }`}
              >
                {[...row, ...row].map((item, index) => (
                  <SkillChip key={`${item.name}-${index}`} {...item} />
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default SkillsSection;
