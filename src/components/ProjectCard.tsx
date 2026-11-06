import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { projectCategories, type Project } from "@/data/projects";

export function ProjectCard({ project, index = 0, showSummary = true, headingLevel = "h3", reveal = true }: {
  project: Project;
  index?: number;
  showSummary?: boolean;
  headingLevel?: "h2" | "h3";
  reveal?: boolean;
}) {
  const H = headingLevel;
  return (
    <article
      data-reveal={reveal ? "" : undefined}
      style={{ ["--reveal-delay" as string]: `${(index % 4) * 90}ms` }}
      className="group relative flex flex-col"
    >
      <div className="img-zoom relative aspect-[4/3] overflow-hidden rounded-[3px] bg-mist">
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          placeholder="blur"
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <span className="absolute inset-0 bg-brand-dark/0 transition-colors duration-500 group-hover:bg-brand-dark/15" aria-hidden />
      </div>
      <p className="mt-4 text-[0.68rem] font-semibold tracking-[0.16em] text-brand-light uppercase">{projectCategories[project.category]}</p>
      <H className="mt-1.5 text-[1.05rem] font-semibold transition-colors group-hover:text-brand">
        <Link href={`/proyectos/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
          {project.title}
        </Link>
      </H>
      <p className="mt-1 flex items-center gap-1.5 text-[0.8rem] text-body">
        <MapPin className="size-3.5" aria-hidden />
        {project.location}
      </p>
      {showSummary && <p className="mt-3 text-[0.88rem] leading-relaxed">{project.summary}</p>}
      <span className="link-arrow mt-4">
        Ver proyecto <ArrowRight aria-hidden />
      </span>
    </article>
  );
}
