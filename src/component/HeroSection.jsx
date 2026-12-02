"use client";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import ImageWithEffect from "./ImgWithEffect";

const HeroSection = ({ site }) => {
  const roles = site?.roles?.length ? site.roles : ["Electrical Engineer"];
  const sequence = roles.flatMap((role) => [role, 2000]);
  const paragraphs = (site?.bio || "").split(/\n{2,}/).filter(Boolean);

  return (
    <section className="mb-10" id="home">
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-12 sm:items-center">
        <div className="sm:col-span-7">
          <p className="pt-2 text-base font-semibold uppercase tracking-[0.24em] text-[var(--accent)] sm:text-lg">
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

          <div className="mt-7 flex flex-wrap items-center">
            <ImageWithEffect
              href={
                site?.linkedin ||
                "https://www.linkedin.com/in/madinurhidayat/"
              }
              src="/img/linkedin.svg"
              alt="LinkedIn"
              width={60}
              height={60}
              border="rounded-lg"
              color="bg-[#0384fc]"
              gColor="var(--glow-social)"
            />
            <ImageWithEffect
              href={site?.github || "https://github.com/Madinu18"}
              src="/img/github.png"
              alt="GitHub"
              width={60}
              height={60}
              border="rounded-full"
              color="bg-[#ffffff]"
              gColor="var(--glow-github)"
            />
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
