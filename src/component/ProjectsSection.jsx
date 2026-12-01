"use client";
import React, { useRef } from "react";
import ProjectCard from "./ProjectCard";

const ProjectsSection = ({ projects = [] }) => {
  const ref = useRef(null);

  return (
    <section className="scroll-mt-24" id="projects">
      <h2 className="text-center text-2xl sm:text-4xl font-bold text-[var(--text)] mt-4 mb-8 md:mb-12">
        My Projects
      </h2>
      <div ref={ref} className="grid md:grid-cols-3 gap-8 md:gap-12">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
