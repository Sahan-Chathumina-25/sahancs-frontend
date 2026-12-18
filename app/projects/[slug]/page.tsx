import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactCta } from "@/components/home/ContactCta";
import { getCategory } from "@/data/categories";
import {
  getProjectBySlug,
  getProjectSlugs,
  getPublishedProjects,
} from "@/data/projects";
import { cn } from "@/lib/utils";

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
          url: project.thumbnail,
          width: 1600,
          height: 1000,
          alt: `${project.title} website screenshot`,
        },
      ],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const primaryCategory = getCategory(project.categories[0]);
  const caseStudy = project.caseStudy;

  const caseSections: { label: string; body: string }[] = [];
  if (caseStudy?.overview) caseSections.push({ label: "Overview", body: caseStudy.overview });
  if (caseStudy?.objectives) caseSections.push({ label: "Objectives", body: caseStudy.objectives });
  if (caseStudy?.role) caseSections.push({ label: "Role", body: caseStudy.role });
  if (caseStudy?.designProcess) caseSections.push({ label: "Design process", body: caseStudy.designProcess });
  if (caseStudy?.developmentProcess) caseSections.push({ label: "Development process", body: caseStudy.developmentProcess });
  if (caseStudy?.challenges) caseSections.push({ label: "Challenges", body: caseStudy.challenges });

  const published = getPublishedProjects();
  const position = published.findIndex((item) => item.slug === project.slug);
  const previous =
    published[(position - 1 + published.length) % published.length];
  const next = published[(position + 1) % published.length];

  const [heroShot, ...galleryShots] = project.gallery;

  return (
    <>
      {/* ------------------------------------------------ hero */}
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

          <div className="mt-9 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <Chip tone="purple">{project.type}</Chip>
                {project.categories.map((categorySlug) => (
                  <Chip key={categorySlug}>
                    {getCategory(categorySlug)?.title ?? categorySlug}
                  </Chip>
                ))}
              </div>

              <h1 className="display mt-7 text-[clamp(2.5rem,6vw,5.25rem)]">
                {project.title}
                <span className="text-purple">.</span>
              </h1>

              <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-ink/70 md:text-xl">
                {project.description}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                {project.liveUrl ? (
                  <Button href={project.liveUrl} variant="primary">
                    Visit live site
                    <ArrowUpRight aria-hidden="true" size={15} strokeWidth={2.4} />
                  </Button>
                ) : null}
                <Button href="#case-study" variant="outline">
                  Read case study
                </Button>
              </div>
            </Reveal>

            <Reveal delay={90} className="lg:col-span-5">
              <dl className="border-t border-line">
                <div className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                  <dt className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-muted">
                    Type
                  </dt>
                  <dd className="text-right text-sm font-semibold text-ink">
                    {project.type}
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                  <dt className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-muted">
                    Niches
                  </dt>
                  <dd className="flex flex-wrap justify-end gap-2">
                    {project.categories.map((categorySlug) => (
                      <Link
                        key={categorySlug}
                        href="/projects"
                        className="text-sm font-semibold text-ink transition-colors hover:text-purple"
                      >
                        {getCategory(categorySlug)?.title ?? categorySlug}
                      </Link>
                    ))}
                  </dd>
                </div>

                <div className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                  <dt className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-muted">
                    Built with
                  </dt>
                  <dd className="flex flex-wrap justify-end gap-x-3 gap-y-1 text-right text-sm font-semibold text-ink">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </dd>
                </div>

                {project.liveUrl ? (
                  <div className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                    <dt className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-muted">
                      Live
                    </dt>
                    <dd>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-purple"
                      >
                        {project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                        <ArrowUpRight
                          aria-hidden="true"
                          size={14}
                          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    </dd>
                  </div>
                ) : null}
              </dl>
            </Reveal>
          </div>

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

      {/* ------------------------------------------------ gallery */}
      {project.gallery.length > 0 ? (
        <section className="section-sm">
          <div className="container-site flex flex-col gap-6">
            {heroShot ? (
              <Reveal className="overflow-hidden border border-line bg-surface">
                <img
                  src={heroShot}
                  width={1600}
                  height={1000}
                  alt={`${project.title} — website screenshot`}
                  loading="eager"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </Reveal>
            ) : null}

            {galleryShots.length > 0 ? (
              <div
                className={cn(
                  "grid gap-6",
                  galleryShots.length > 1 && "sm:grid-cols-2",
                )}
              >
                {galleryShots.map((shot, index) => (
                  <Reveal
                    key={shot}
                    delay={index * 70}
                    className="overflow-hidden border border-line bg-surface"
                  >
                    <img
                      src={shot}
                      width={1600}
                      height={1000}
                      alt={`${project.title} — screenshot ${index + 2}`}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </Reveal>
                ))}
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* ------------------------------------------------ case study */}
      <section id="case-study" className="section scroll-mt-24">
        <div className="container-site">
          <div className="grid gap-10 border-t border-line pt-14 md:pt-16 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <SectionHeading
                eyebrow="Case study"
                title={
                  <>
                    THE
                    <br />
                    PROJECT<span className="text-purple">.</span>
                  </>
                }
              />
            </Reveal>

            <div className="flex flex-col gap-9 lg:col-span-7 lg:col-start-6">
              {caseSections.map((section, index) => (
                <Reveal key={section.label} delay={index * 60}>
                  {index === 0 ? (
                    <p className="text-lg leading-relaxed text-ink/75 md:text-xl">
                      {section.body}
                    </p>
                  ) : (
                    <div className="flex flex-col gap-3">
                      <h2 className="text-[0.7rem] font-bold uppercase tracking-[0.22em] text-purple">
                        {section.label}
                      </h2>
                      <p className="max-w-[62ch] text-base leading-relaxed text-ink/70">
                        {section.body}
                      </p>
                    </div>
                  )}
                </Reveal>
              ))}

              <Reveal delay={caseSections.length * 60}>
                <div className="flex flex-wrap gap-2 border-t border-line pt-7">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-line px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ next / previous */}
      <section className="section-sm">
        <div className="container-site">
          <div className="grid gap-5 sm:grid-cols-2">
            <Reveal>
              <Link
                href={`/projects/${previous.slug}`}
                className="card card-hover flex h-full flex-col gap-2 p-6 md:p-7"
              >
                <span className="flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-muted">
                  <ArrowLeft aria-hidden="true" size={13} />
                  Previous
                </span>
                <span className="display mt-1 text-[1.5rem] transition-colors group-hover:text-purple md:text-[1.75rem]">
                  {previous.title}
                </span>
              </Link>
            </Reveal>

            <Reveal delay={70}>
              <Link
                href={`/projects/${next.slug}`}
                className="card card-hover flex h-full flex-col items-end gap-2 p-6 text-right md:p-7"
              >
                <span className="flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-muted">
                  Next project
                  <ArrowRight aria-hidden="true" size={13} />
                </span>
                <span className="display mt-1 text-[1.5rem] md:text-[1.75rem]">
                  {next.title}
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
