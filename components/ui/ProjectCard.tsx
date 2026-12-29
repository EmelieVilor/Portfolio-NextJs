import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/ProjectType";

export default function ProjectCard({
  project,
  reversed = false,
}: {
  project: Project;
  reversed?: boolean;
}) {
  const { featured } = project;
  const href = `/projects/${project.slug}`;

  return (
    <div
      className={`ProjectCard flex flex-col ${
        featured
          ? `gap-7 lg:gap-14 lg:items-center ${reversed ? "lg:flex-row-reverse" : "lg:flex-row"}`
          : "gap-5"
      }`}
    >
      <Link
        href={href}
        aria-hidden
        tabIndex={-1}
        className={featured ? "block w-full lg:w-3/5 shrink-0" : "block relative w-full aspect-7/4"}
      >
        {featured ? (
          <Image
            width={1600}
            height={929}
            sizes="(min-width: 1024px) 690px, 100vw"
            src={project.img}
            alt=""
            className="w-full h-auto"
          />
        ) : (
          <Image
            fill
            sizes="(min-width: 768px) 545px, 100vw"
            src={project.img}
            alt=""
            className="object-contain object-left-bottom"
          />
        )}
      </Link>
      <div className="flex flex-col gap-3 items-start">
        <h2>{project.title}</h2>
        <p>{project.summary}</p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <p key={tag} className="tags bg-tags">
              {tag}
            </p>
          ))}
        </div>
        <Link
          href={href}
          aria-label={`Read about the project ${project.title}`}
          className="mt-2 text-[14px] underline underline-offset-6 decoration-2 decoration-accent hover:text-accent transition-all"
        >
          Read about the project
        </Link>
      </div>
    </div>
  );
}
