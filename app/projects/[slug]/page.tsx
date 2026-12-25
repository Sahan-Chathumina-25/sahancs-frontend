import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import { ContactCta } from "@/components/home/ContactCta";
import { getCategory } from "@/data/categories";
import {
  getAllShots,
  getProjectBySlug,
  getProjectCategories,
  getProjectSlugs,
  getRelatedProjects,
} from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectInfoPanel } from "@/components/projects/ProjectInfoPanel";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import { ScreenshotGallery } from "@/components/projects/ScreenshotGallery";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} — Sahan Chathumina`,
      description: project.summary,
      url: `/projects/${project.slug}`,
      images: [
        {
          url: project.screens.thumbnail,
          width: 1200,
          height: 750,
          alt: `${project.title} website screenshot`,
        },
      ],
    },
  };
}

/* ------------------------------------------------------------------ */
/* Editorial case-study section: index rail left, content right        */
/* ------------------------------------------------------------------ */
function CaseBlock({
  index,
  label,
  title,
  children,
  full = false,
}: {
  index: string;
  label: string;
  title: ReactNode;
  children: ReactNode;
  /** Render content full-width under the heading (gallery, lists). */
  full?: boolean;
}) {
  return (
    <section className="section scroll-mt-24 border-t border-line">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <Reveal className={full ? "lg:col-span-6" : "lg:col-span-4"}>
            <span className="flex items-center gap-3 text-[0.65rem] font-bold uppercase tracking-[0.24em] text-muted">
              <span className="text-purple">{index}</span>
              <span aria-hidden="true" className="h-px w-8 bg-line" />
              {label}
            </span>
            <h2 className="display mt-5 text-[clamp(1.75rem,3vw,2.75rem)]">
              {title}
            </h2>
          </Reveal>

          <div className={full ? "lg:col-span-12" : "lg:col-span-7 lg:col-start-6"}>
            {full ? <div className="mt-4">{children}</div> : children}
          </div>
        </div>
      </div>
    </section>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const primaryCategory = getCategory(project.category);
  const categorySlugs = getProjectCategories(project);
  const caseStudy = project.caseStudy;
  const allShots = getAllShots(project);
  const related = getRelatedProjects(project, 2);
  const domain = project.liveUrl
    ? new URL(project.liveUrl).host.replace(/^www\./, "")
    : null;

  return (
    <>
      {/* ================================ 01 — introduction */}
      <section className="relative overflow-hidden pb-10 pt-24 md:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-gradient-to-b from-surface to-transparent"
        />

        <div className="container-site">
          <Link href="/projects" className="arrow-link">
            <ArrowLeft aria-hidden="true" size={15} strokeWidth={2.4} />
            All projects
          </Link>

          <Reveal className="mt-9 max-w-[62rem]">
            <div className="flex flex-wrap items-center gap-2">
              <Chip tone="purple">{project.type}</Chip>
              {categorySlugs.map((categorySlug) => (
                <Chip key={categorySlug}>
                  {getCategory(categorySlug)?.title ?? categorySlug}
                </Chip>
              ))}
            </div>

            <h1 className="display mt-7 text-[clamp(2.5rem,6vw,5.25rem)]">
              {project.title}
              <span className="text-purple">.</span>
            </h1>

            <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-ink/70 md:text-xl">
              {project.description}
            </p>
          </Reveal>

          <div className="mt-12 flex items-center justify-between gap-6 border-t border-line pt-6">
            <span className="flex items-center gap-3 text-[0.65rem] font-bold uppercase tracking-[0.24em] text-muted">
              <span className="text-purple">
                {primaryCategory?.number ?? "—"}
              </span>
              <span aria-hidden="true" className="h-px w-8 bg-line" />
              {primaryCategory?.title ?? "Project"}
            </span>
            <span className="hidden text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-muted sm:block">
              Portfolio — 2026
            </span>
          </div>
        </div>
      </section>

      {/* ================================ 02 / 08 — screenshot preview + info */}
      <section className="section-sm scroll-mt-24">
        <div className="container-site">
          <Reveal className="flex flex-col gap-4 border-t border-line pt-12 md:pt-14">
            <span className="flex items-center gap-3 text-[0.65rem] font-bold uppercase tracking-[0.24em] text-muted">
              <span className="text-purple">02</span>
              <span aria-hidden="true" className="h-px w-8 bg-line" />
              Main screenshot
              <span aria-hidden="true" className="h-px w-8 bg-line" />
              <span className="text-purple">08</span>
              Device previews
            </span>
            <h2 className="display text-[clamp(1.75rem,3vw,2.75rem)]">
              SCREENSHOT PREVIEW<span className="text-purple">.</span>
            </h2>
            <p className="max-w-[58ch] text-base leading-relaxed text-ink/70">
              The main website screenshot in a browser window — switch to mobile
              or tablet previews when those captures are available, and click
              any screenshot to enlarge it.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-8">
              <ProjectShowcase project={project} priority />
            </Reveal>
            <Reveal delay={90} className="lg:col-span-4">
              <ProjectInfoPanel project={project} className="lg:sticky lg:top-24" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================================ 03 — overview */}
      {caseStudy?.overview ? (
        <CaseBlock
          index="03"
          label="Overview"
          title={
            <>
              THE PROJECT<span className="text-purple">.</span>
            </>
          }
        >
          <Reveal>
            <p className="text-lg leading-relaxed text-ink/75 md:text-xl">
              {caseStudy.overview}
            </p>
          </Reveal>
        </CaseBlock>
      ) : null}

      {/* ================================ 04 — objectives */}
      {caseStudy?.objectives ? (
        <CaseBlock
          index="04"
          label="Objectives"
          title={
            <>
              WHAT IT SETS
              <br />
              OUT TO DO<span className="text-purple">.</span>
            </>
          }
        >
          <Reveal>
            <p className="max-w-[62ch] text-base leading-relaxed text-ink/70 md:text-lg">
              {caseStudy.objectives}
            </p>
          </Reveal>
        </CaseBlock>
      ) : null}

      {/* ================================ 05 — role & contribution */}
      {caseStudy?.contribution ? (
        <CaseBlock
          index="05"
          label="My role"
          title={
            <>
              MY CONTRIBUTION<span className="text-purple">.</span>
            </>
          }
        >
          <Reveal>
            <p className="max-w-[62ch] text-base leading-relaxed text-ink/70 md:text-lg">
              {caseStudy.contribution}
            </p>
          </Reveal>
        </CaseBlock>
      ) : null}

      {/* ================================ 06 — technologies */}
      <CaseBlock
        index="06"
        label="Stack"
        title={
          <>
            TECHNOLOGIES
            <br />
            USED<span className="text-purple">.</span>
          </>
        }
      >
        <Reveal>
          <ul className="border-t border-line">
            {project.technologies.map((tech, index) => (
              <li
                key={tech}
                className="flex items-baseline justify-between gap-6 border-b border-line py-4"
              >
                <span className="flex items-baseline gap-5">
                  <span className="text-[0.65rem] font-bold tracking-[0.18em] text-purple">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="display text-[1.35rem] md:text-[1.6rem]">
                    {tech}
                  </span>
                </span>
                <span aria-hidden="true" className="h-px w-10 bg-line" />
              </li>
            ))}
          </ul>
        </Reveal>
      </CaseBlock>

      {/* ================================ 07 — full gallery */}
      <CaseBlock
        index="07"
        label="Gallery"
        title={
          <>
            FULL SCREENSHOT
            <br />
            GALLERY<span className="text-purple">.</span>
          </>
        }
        full
      >
        <ScreenshotGallery shots={allShots} label={project.title} />
      </CaseBlock>

      {/* ================================ 09 — challenges */}
      {caseStudy?.challenges ? (
        <CaseBlock
          index="09"
          label="Challenges"
          title={
            <>
              DEVELOPMENT
              <br />
              CHALLENGES<span className="text-purple">.</span>
            </>
          }
        >
          <Reveal>
            <p className="max-w-[62ch] text-base leading-relaxed text-ink/70 md:text-lg">
              {caseStudy.challenges}
            </p>
          </Reveal>
        </CaseBlock>
      ) : null}

      {/* ================================ 10 — live website */}
      {project.liveUrl ? (
        <section className="section surface-dark">
          <div className="container-site flex flex-col items-start gap-9 md:flex-row md:items-center md:justify-between">
            <Reveal>
              <span className="flex items-center gap-3 text-[0.65rem] font-bold uppercase tracking-[0.24em] text-white/50">
                <span className="text-purple">10</span>
                <span aria-hidden="true" className="h-px w-8 bg-white/25" />
                Final website
              </span>
              <h2 className="display mt-5 text-[clamp(2rem,5vw,3.75rem)]">
                VIEW THE LIVE
                <br />
                WEBSITE<span className="text-purple">.</span>
              </h2>
              <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-white/70">
                {domain} is live — explore the full site, or open it in a new
                tab.
              </p>
            </Reveal>
            <Reveal delay={80}>
              <Button href={project.liveUrl} variant="light" target="_blank" rel="noopener noreferrer">
                Visit {domain}
                <ArrowUpRight aria-hidden="true" size={15} strokeWidth={2.4} />
              </Button>
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* ================================ 11 — related projects */}
      {related.length > 0 ? (
        <section className="section">
          <div className="container-site">
            <Reveal className="flex flex-wrap items-end justify-between gap-6 border-t border-line pt-12 md:pt-14">
              <span className="flex flex-col gap-5">
                <span className="flex items-center gap-3 text-[0.65rem] font-bold uppercase tracking-[0.24em] text-muted">
                  <span className="text-purple">11</span>
                  <span aria-hidden="true" className="h-px w-8 bg-line" />
                  Related projects
                </span>
                <span className="display text-[clamp(1.75rem,3vw,2.75rem)]">
                  KEEP EXPLORING<span className="text-purple">.</span>
                </span>
              </span>
              <Link href="/projects" className="arrow-link pb-1">
                All projects
                <ArrowUpRight aria-hidden="true" size={15} strokeWidth={2.4} />
              </Link>
            </Reveal>

            <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2">
              {related.map((item, index) => (
                <Reveal key={item.id} delay={index * 70}>
                  <ProjectCard project={item} index={index} layout="grid" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <ContactCta />
    </>
  );
}
