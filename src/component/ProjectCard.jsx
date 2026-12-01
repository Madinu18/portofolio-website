import React from "react";
import { CodeBracketIcon, EyeIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

const ProjectCard = ({ project }) => {
  const { slug, title, summary, cover, repo, year } = project;
  const articleUrl = `/projects/${slug}`;

  return (
    <div className="bg-[var(--surface)] border border-[var(--border)] p-3 rounded-xl">
      <div
        className="h-52 md:h-72 rounded-t-xl relative group"
        style={{
          background: `url(${cover})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="overlay items-center justify-center absolute top-0 left-0 w-full h-full bg-[#181818] bg-opacity-0 hidden group-hover:flex group-hover:bg-opacity-80 transition-all duration-500 ">
          <Link
            href={articleUrl}
            aria-label={`Read the ${title} case study`}
            className="h-14 w-14 mr-2 border-2 relative rounded-full border-[#ADB7BE] hover:border-white group/link"
          >
            <EyeIcon className="h-8 w-8 text-[#ADB7BE] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group-hover/link:text-white" />
          </Link>
          <Link
            href={repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title} source code on GitHub`}
            className="h-14 w-14 mr-2 border-2 relative rounded-full border-[#ADB7BE] hover:border-white group/link"
          >
            <CodeBracketIcon className="h-10 w-10 text-[#ADB7BE] absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group-hover/link:text-white" />
          </Link>
        </div>
      </div>

      <div className="text-[var(--text)] rounded-b-xl mt-3 py-6 px-4">
        <p className="text-xs text-[var(--body)] mb-2">{year}</p>
        <h5 className="text-xl font-semibold mb-2">
          <Link
            href={articleUrl}
            className="transition-colors hover:text-[var(--accent)]"
          >
            {title}
          </Link>
        </h5>
        <p className="text-[var(--body)]">{summary}</p>
        <Link
          href={articleUrl}
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:opacity-80"
        >
          Read case study <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;
