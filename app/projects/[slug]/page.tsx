import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { ArrowDownOnSquareIcon, ArrowTopRightOnSquareIcon } from "@heroicons/react/16/solid";
import { projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

const buttonStyle =
  "flex gap-3 items-center justify-center bg-dark uppercase text-xs tracking-widest font-sans py-3 px-5 border-2 border-accent hover:bg-accent hover:text-dark transition-all";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} | Emelie Vilör`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const facts = [
    { label: "My role", value: project.role },
    { label: "Team", value: project.team },
    { label: "When", value: project.when },
    { label: "Built with", value: project.builtWith },
  ].filter((fact) => fact.value);
  const gallery = project.screenshots.slice(project.details.length);

  return (
    <article className="ProjectPage -mb-40">
      <div className="max-w-300 mx-auto px-8 pt-14">
        <Link
          href="/#projects"
          className="inline-block mb-6 uppercase text-xs tracking-widest hover:text-accent transition-all"
        >
          All projects
        </Link>
        <h1 className="ml-0 font-sans text-[18px] text-accent tracking-[2.5] font-medium">
          {project.title}
        </h1>
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-7 mt-4">
          <p className="max-w-155">{project.summary}</p>
          <div className="flex flex-wrap gap-4">
            {project.livelink && (
              <a className={buttonStyle} href={project.livelink}>
                Visit website <ArrowTopRightOnSquareIcon className="w-4 h-4" />
              </a>
            )}
            {project.githublink && (
              <a className={buttonStyle} href={project.githublink}>
                View code on GitHub <FontAwesomeIcon icon={faGithub} />
              </a>
            )}
            {project.downloadlink && (
              <a className={buttonStyle} href={project.downloadlink}>
                Download <ArrowDownOnSquareIcon className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="relative mt-14">
        <div className="absolute inset-x-0 top-[34%] -bottom-px bg-dark [clip-path:polygon(0_22%,100%_0,100%_100%,0_100%)]" />
        <div className="relative max-w-300 mx-auto px-8">
          <Image
            width={1600}
            height={929}
            preload
            sizes="(min-width: 1200px) 1136px, 100vw"
            src={project.img}
            alt={project.title}
            className="w-full max-w-3xl mx-auto h-auto"
          />
        </div>
      </div>

      <div className="bg-dark pt-12">
        <div className="max-w-300 mx-auto px-8">
          <dl className="flex flex-wrap justify-center gap-x-12 gap-y-7 text-center border-b-2 border-tags pb-10">
            {facts.map((fact) => (
              <div key={fact.label} className="w-full sm:w-60">
                <dt className="text-accent text-[14px]">{fact.label}</dt>
                <dd className="font-mono tracking-wide text-[14px] mt-1">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="bg-dark pb-60">
        <div className="max-w-300 mx-auto px-8 pt-26 flex flex-col gap-28">
          <TextSection title="The assignment" text={project.desc} extra={project.contribution} />

          {project.details.map((detail, i) => (
            <section
              key={detail.text}
              className={`flex flex-col gap-8 lg:gap-14 lg:items-center ${
                i % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"
              }`}
            >
              <Image
                width={1600}
                height={928}
                sizes="(min-width: 1024px) 720px, 100vw"
                src={project.screenshots[i]}
                alt={`${project.title}, screenshot ${i + 1}`}
                className="w-full lg:w-5/8 h-auto shrink-0"
              />
              <div>
                {detail.title && <h2 className="mb-3">{detail.title}</h2>}
                <p className="whitespace-pre-line">{detail.text}</p>
              </div>
            </section>
          ))}

          {gallery.length > 0 && (
            <section>
              {project.gallery && (
                <div className="mb-9">
                  <TextSection title={project.gallery.title} text={project.gallery.text} />
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {gallery.map((src, i) => (
                  <figure key={src}>
                    <Image
                      width={1000}
                      height={667}
                      sizes="(min-width: 768px) 552px, 100vw"
                      src={src}
                      alt={project.gallery?.captions[i] ?? `${project.title}, screenshot ${project.details.length + i + 1}`}
                      className="w-full h-auto"
                    />
                    {project.gallery?.captions[i] && (
                      <figcaption className="font-mono tracking-wide text-[14px] mt-3">
                        {project.gallery.captions[i]}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </section>
          )}

          {project.learned && <TextSection title="What I learned" text={project.learned} />}

          <Link
            href={`/projects/${next.slug}`}
            className="block text-center border-t-2 border-tags pt-10 hover:text-accent transition-all"
          >
            <h3>Next project</h3>
            <h2>{next.title}</h2>
          </Link>
        </div>
      </div>
    </article>
  );
}

function TextSection({ title, text, extra }: { title: string; text: string; extra?: string }) {
  return (
    <div className="flex flex-col lg:flex-row gap-4 lg:gap-16">
      <h2 className="lg:w-1/3 shrink-0">{title}</h2>
      <div className="max-w-175">
        <p className="whitespace-pre-line">{text}</p>
        {extra && <p className="whitespace-pre-line mt-4">{extra}</p>}
      </div>
    </div>
  );
}
