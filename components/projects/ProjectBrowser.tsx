"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Building2,
  Coffee,
  Layout,
  Plane,
  Shield,
  ShoppingBag,
  Terminal,
  User,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories, getCategory } from "@/data/categories";
import { getPublishedProjects, getProjectsByCategory } from "@/data/projects";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  coffee: Coffee,
  "shopping-bag": ShoppingBag,
  plane: Plane,
  building: Building2,
  user: User,
  layout: Layout,
  terminal: Terminal,
  shield: Shield,
};

const ALL = "all";

export function ProjectBrowser() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  /* Category view lives in the URL (?category=slug) so views are linkable. */
  const requested = searchParams.get("category");
  const active = requested && getCategory(requested) ? requested : ALL;

  const published = getPublishedProjects();
  const filtered =
    active === ALL
      ? published
      : published.filter((project) =>
          [project.category, ...project.additionalCategories].includes(active),
        );
  const activeCategory = active === ALL ? undefined : getCategory(active);

  const goToGrid = () => {
    const node = document.getElementById("project-grid");
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    node.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  };

  const selectCategory = (slug: string) => {
    const query = slug === ALL ? "" : `?category=${slug}`;
    router.replace(`${pathname}${query}`, { scroll: false });
    goToGrid();
  };

  return (
    <>
      {/* ---------------- niche showcase ---------------- */}
      <Reveal>
        <SectionHeading
          eyebrow="Niches"
          title={
            <>
              AREAS I BUILD
              <span className="text-purple">.</span>
            </>
          }
          lead="Eight niches, one project per record — a project filed under two niches appears once, in both filters."
        />
      </Reveal>

      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 md:mt-16">
        {categories.map((category, index) => {
          const Icon = ICONS[category.icon] ?? Terminal;
          const count = getProjectsByCategory(category.slug).length;
          const isActive = active === category.slug;

          return (
            <Reveal as="li" key={category.slug} delay={index * 50}>
              <button
                type="button"
                onClick={() => selectCategory(category.slug)}
                aria-pressed={isActive}
                className={cn(
                  "card card-hover flex h-full w-full flex-col gap-3 p-6 text-left md:p-7",
                  isActive && "border-purple bg-purple-soft/60",
                )}
              >
                <span className="flex items-start justify-between gap-4">
                  <span
                    className={cn(
                      "display text-3xl transition-colors",
                      isActive ? "text-purple" : "text-line",
                    )}
                  >
                    {category.number}
                  </span>
                  <Icon
                    aria-hidden="true"
                    size={18}
                    strokeWidth={1.7}
                    className={cn(
                      "transition-colors",
                      isActive ? "text-purple" : "text-muted",
                    )}
                  />
                </span>

                <span className="display text-[1.35rem]">{category.title}</span>

                <span className="text-sm leading-relaxed text-ink/70">
                  {category.description}
                </span>

                <span
                  className={cn(
                    "mt-auto pt-2 text-[0.65rem] font-bold uppercase tracking-[0.18em] transition-colors",
                    isActive ? "text-purple" : "text-muted",
                  )}
                >
                  {count} project{count === 1 ? "" : "s"}
                </span>
              </button>
            </Reveal>
          );
        })}
      </ul>

      {/* ---------------- filter + grid ---------------- */}
      <div id="project-grid" className="mt-20 scroll-mt-28 border-t border-line pt-14 md:mt-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <span className="eyebrow">Work</span>
            <h2 className="display text-[clamp(2rem,4vw,3.25rem)]">
              {activeCategory ? (
                <>
                  {activeCategory.title}
                  <span className="text-purple">.</span>
                </>
              ) : (
                <>
                  ALL PROJECTS<span className="text-purple">.</span>
                </>
              )}
            </h2>
          </div>
          <p className="pb-1 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-muted">
            {filtered.length} project{filtered.length === 1 ? "" : "s"}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2.5" role="group" aria-label="Filter projects by niche">
          <button
            type="button"
            className="pill"
            aria-pressed={active === ALL}
            onClick={() => selectCategory(ALL)}
          >
            All
            <span className="pill-count">{published.length}</span>
          </button>

          {categories.map((category) => (
            <button
              key={category.slug}
              type="button"
              className="pill"
              aria-pressed={active === category.slug}
              onClick={() => selectCategory(category.slug)}
            >
              {category.filterLabel}
              <span className="pill-count">
                {getProjectsByCategory(category.slug).length}
              </span>
            </button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <div
            key={active}
            className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 md:mt-16"
          >
            {filtered.map((project, index) => (
              <Reveal key={project.id} delay={index * 70}>
                <ProjectCard project={project} index={index} layout="grid" />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-12 border border-dashed border-line bg-surface px-6 py-16 text-center md:mt-16">
            <p className="display text-[clamp(1.75rem,4vw,2.5rem)]">
              NEW PROJECTS
              <br className="sm:hidden" /> COMING SOON
              <span className="text-purple">.</span>
            </p>
            <p className="mx-auto mt-4 max-w-[46ch] text-sm leading-relaxed text-ink/70 md:text-base">
              Nothing published in this category yet — new projects coming soon.
              Tell me what you need built and it could be the first.
            </p>
            <div className="mt-7 flex justify-center">
              <Button href="/contact" variant="outline">
                Start a project
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
