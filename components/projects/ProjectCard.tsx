import Link from "next/link";
import { ArrowUpRight, ArrowRight, Lock } from "lucide-react";
import type { Project } from "@/data/projects";
import { getCategory } from "@/data/categories";
import { getProjectCategories } from "@/data/projects";
import { Chip } from "@/components/ui/Chip";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  index: number;
  /** Large alternating presentation used on the homepage. */
  layout?: "grid" | "featured";
  reverse?: boolean;
}

function getDomain(project: Project): string {
  if (!project.liveUrl) return project.slug;
  try {
    return new URL(project.liveUrl).host.replace(/^www\./, "");
  } catch {
    return project.slug;
  }
}

export function ProjectCard({
  project,
  index,
  layout = "grid",
  reverse = false,
}: ProjectCardProps) {
  const number = String(index + 1).padStart(2, "0");
  const href = `/projects/${project.slug}`;
  const categorySlugs = getProjectCategories(project);

  const image = (
    <div className="browser-frame">
      <div className="browser-bar !py-2" aria-hidden="true">
        <div className="browser-dots">
          <span className="browser-dot" />
          <span className="browser-dot" />
          <span className="browser-dot" />
        </div>
        <div className="browser-url !max-w-[14rem] !py-1">
          <Lock size={9} strokeWidth={2.6} />
          <span>{getDomain(project)}</span>
        </div>
        <span className="w-6 text-right text-[0.6rem] font-bold tracking-[0.14em] text-muted">
          {number}
        </span>
      </div>
      <div className="overflow-hidden">
        <img
          src={project.screens.thumbnail}
          width={1200}
          height={750}
          alt={`${project.title} website screenshot`}
          loading={layout === "featured" && index === 0 ? "eager" : "lazy"}
          fetchPriority={layout === "featured" && index === 0 ? "high" : "auto"}
          decoding="async"
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-[1.035]"
        />
      </div>
    </div>
  );

  const meta = (
    <div className="flex flex-wrap items-center gap-2">
      <Chip tone="purple">{project.type}</Chip>
      {categorySlugs.map((slug) => (
        <Chip key={slug}>{getCategory(slug)?.title ?? slug}</Chip>
      ))}
    </div>
  );

  const body = (
    <div className="flex flex-col gap-4">
      <h3
        className={cn(
          "display",
          layout === "featured"
            ? "text-[clamp(2rem,4vw,3.25rem)]"
            : "text-[clamp(1.75rem,3vw,2.5rem)]",
        )}
      >
        <Link href={href} className="transition-colors hover:text-purple">
          {project.title}
        </Link>
      </h3>

      <p className="max-w-[52ch] text-sm leading-relaxed text-ink/70 md:text-base">
        {layout === "featured" ? project.description : project.summary}
      </p>

      {project.technologies.length > 0 ? (
        <ul className="flex flex-wrap gap-2 pt-1">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="border border-line px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="flex flex-wrap items-center gap-6 pt-3">
        <Link href={href} className="arrow-link">
          View project
          <ArrowRight aria-hidden="true" size={15} strokeWidth={2.4} />
        </Link>
        <Link
          href={`${href}#case-study`}
          className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-muted underline-offset-4 transition-colors hover:text-purple hover:underline"
        >
          Case study
        </Link>
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto hidden items-center gap-1.5 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-muted transition-colors hover:text-purple sm:inline-flex"
          >
            Live site
            <ArrowUpRight aria-hidden="true" size={14} />
          </a>
        ) : null}
      </div>
    </div>
  );

  if (layout === "featured") {
    return (
      <article className="group grid gap-8 border-t border-line pt-10 lg:grid-cols-12 lg:items-center lg:gap-14">
        <div
          className={cn(
            "lg:col-span-7",
            reverse ? "lg:order-2 lg:col-start-6" : "",
          )}
        >
          <Link href={href} aria-label={`${project.title} — view project`}>
            {image}
          </Link>
        </div>
        <div
          className={cn(
            "flex flex-col gap-5 lg:col-span-5",
            reverse ? "lg:order-1 lg:col-start-1 lg:row-start-1" : "",
          )}
        >
          {meta}
          {body}
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col gap-5">
      <Link href={href} aria-label={`${project.title} — view project`}>
        {image}
      </Link>
      {meta}
      {body}
    </article>
  );
}
