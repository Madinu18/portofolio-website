"use client";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";

const GitHubIcon = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const LinkedInIcon = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const socialLinkClass =
  "group inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm text-[var(--body)] transition-colors duration-200 hover:border-[var(--text)]/25 hover:text-[var(--text)]";

const HeroSection = ({ site }) => {
  const roles = site?.roles?.length ? site.roles : ["Electrical Engineer"];
  const sequence = roles.flatMap((role) => [role, 2000]);
  const paragraphs = (site?.bio || "").split(/\n{2,}/).filter(Boolean);

  return (
    <section className="mb-10" id="home">
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-12 sm:items-start">
        <div className="sm:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
            {site?.greeting}
          </p>

          <h1 className="mt-3 text-4xl font-extrabold leading-[1.05] tracking-tight text-[var(--text)] sm:text-5xl lg:text-6xl">
            {site?.name}
          </h1>

          <div className="mt-4 text-lg font-medium text-[var(--accent)] sm:text-xl">
            <TypeAnimation
              sequence={sequence}
              wrapper="span"
              speed={40}
              repeat={Infinity}
            />
          </div>

          <div className="mt-6 max-w-xl space-y-4 border-l-2 border-[var(--accent)]/40 pl-4">
            {paragraphs.length > 0 ? (
              paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[15px] leading-7 text-[var(--body)]"
                >
                  {paragraph}
                </p>
              ))
            ) : (
              <p className="text-[15px] leading-7 text-[var(--body)]">
                {site?.tagline}
              </p>
            )}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={site?.github || "https://github.com/Madinu18"}
              target="_blank"
              rel="noopener noreferrer"
              className={socialLinkClass}
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={
                site?.linkedin ||
                "https://www.linkedin.com/in/madinurhidayat/"
              }
              target="_blank"
              rel="noopener noreferrer"
              className={socialLinkClass}
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>

        <div className="sm:col-span-5">
          <div className="mx-auto w-[220px] overflow-hidden rounded-xl border border-[var(--border)] sm:ml-auto sm:mr-0 lg:w-[340px]">
            <Image
              src={site?.photo || "/img/profile-website.png"}
              alt={site?.name || "Profile photo"}
              width={1000}
              height={1000}
              className="aspect-square h-auto w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
