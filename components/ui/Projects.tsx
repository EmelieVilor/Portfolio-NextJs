"use client";

import ProjectCard from "./ProjectCard";
import { useContext } from "react";
import projectContext from "@/hooks/ProjectContext";

export default function Projects() {
  const projects = useContext(projectContext);
  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);

  return (
    <div className="Projects bg-dark pt-26 -mb-40 pb-60">
      <div className="max-w-300 mx-auto px-8">
        <div className="text-center mb-12">
          <div className="relative inline-block">
            <h2>Projects</h2>
            <h3>Mix of previous projects.</h3>
            <img
              src="/images/svg/Pil.svg"
              alt=""
              className="w-18 h-auto absolute top-0 left-full ml-5"
            />
          </div>
        </div>
        <div className="flex flex-col gap-22">
          {featured.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              reversed={index % 2 === 1}
            />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-18 mt-24">
          {others.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}
