import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { getCategory } from "@/data/categories";
import { getProjectCategories, type Project } from "@/data/projects";

interface ProjectInfoPanelProps {
  project: Project;
  className?: string;
}

/**
 * Editorial information panel shown beside the screenshot presentation:
 * name, category, type, overview, technologies, contribution and links.
 */
export function ProjectInfoPanel({ project, className }: ProjectInfoPanelProps) {
  const categorySlugs = getProjectCategories(project);
  const contribution = project.caseStudy?.contribution;

  const row = (label: string, content: React.ReactNode) => (
    <div className="border-b border-line px-5 py-4 last:border-b-0 md:px-6">
      <dt className="text-[0.6rem] font-bold uppercase tracking-[0.22em] text-muted">
        {label}
      </dt>
      <dd className="mt-1.5">{content}</dd>
    </div>
  );

  return (
    <aside
      className={className}
      aria-label="Project information"
    >
      <div className="border border-line bg-surface">
        <div className="flex items-center justify-between gap-3 border-b border-line bg-[color-mix(in_srgb,var(--color-purple-soft)_65%,var(--color-surface))] px-5 py-3.5 md:px-6">
          <span className="text-[0.6rem] font-bold uppercase tracking-[0.24em] text-purple-deep">
            Project information
          </span>
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-purple"
          />
        </div>

        <dl>
          {row(
            "Project name",
            <span className="display text-[1.6rem] leading-none">
              {project.title}
            </span>,
          )}

          {row(
            "Project category",
            <span className="flex flex-wrap gap-x-3 gap-y-1">
              {categorySlugs.map((slug) => {
                const category = getCategory(slug);
                if (!category) return null;
                return (
                  <Link
                    key={slug}
                    href={`/projects?category=${slug}`}
                    className="text-sm font-semibold text-ink underline-offset-4 transition-colors hover:text-purple hover:underline"
                  >
                    {category.title}
                  </Link>
                );
              })}
            </span>,
          )}

          {row(
            "Project type",
            <span className="text-sm font-semibold text-ink">
              {project.type}
            </span>,
          )}

          {row(
            "Overview",
            <p className="text-sm leading-relaxed text-ink/70">
              {project.summary}
            </p>,
          )}

          {row(
            "Technologies used",
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="border border-line bg-bg px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-ink/75"
                >
                  {tech}
                </li>
              ))}
            </ul>,
          )}

          {contribution
            ? row(
                "My contribution",
                <p className="text-sm leading-relaxed text-ink/70">
                  {contribution}
                </p>,
              )
            : null}

          {row(
            "Project status",
            <span className="flex items-center gap-2 text-sm font-semibold text-ink">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-purple"
              />
              {project.statusLabel}
            </span>,
          )}
        </dl>

        <div className="border-t border-line px-5 py-5 md:px-6">
          <p className="text-[0.6rem] font-bold uppercase tracking-[0.22em] text-muted">
            Project links
          </p>
          <div className="mt-3.5 flex flex-col gap-2.5">
            {project.liveUrl ? (
              <Button
                href={project.liveUrl}
                variant="primary"
                className="flex-1 justify-center"
                target="_blank"
                rel="noopener noreferrer"
              >
                View live website
                <ArrowUpRight aria-hidden="true" size={14} strokeWidth={2.4} />
              </Button>
            ) : null}
            <Button
              href="#case-study"
              variant={project.liveUrl ? "outline" : "primary"}
              className="flex-1 justify-center"
            >
              View case study
            </Button>
          </div>
        </div>
      </div>
    </aside>
  );
}
