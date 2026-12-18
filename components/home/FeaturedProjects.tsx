"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";
import { getFeaturedProjects, getPublishedProjects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const INITIAL_COUNT = 2;

export function FeaturedProjects() {
  const featured = getFeaturedProjects();
  const total = getPublishedProjects().length;
  const [expanded, setExpanded] = useState(false);

  const visible = expanded ? featured : featured.slice(0, INITIAL_COUNT);
  const hasMore = featured.length > INITIAL_COUNT;

  return (
    <section className="section">
      <div className="container-site">
        <Reveal className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Selected work"
            title={
              <>
                FEATURED
                <br />
                PROJECTS<span className="text-purple">.</span>
              </>
            }
          />
          <Link href="/projects" className="arrow-link pb-2">
            All {total} projects
            <ArrowRight aria-hidden="true" size={15} strokeWidth={2.4} />
          </Link>
        </Reveal>

        <div className="mt-12 flex flex-col gap-14 md:mt-16 md:gap-20">
          {visible.map((project, index) => (
            <Reveal key={project.id} delay={index * 60}>
              <ProjectCard
                project={project}
                index={index}
                layout="featured"
                reverse={index % 2 === 1}
              />
            </Reveal>
          ))}
        </div>

        {hasMore ? (
          <Reveal className="mt-14 flex justify-center border-t border-line pt-12">
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
              className="btn btn-ghost gap-3"
            >
              {expanded ? (
                <>
                  <Minus aria-hidden="true" size={14} />
                  Show less
                </>
              ) : (
                <>
                  <Plus aria-hidden="true" size={14} />
                  Show {featured.length - INITIAL_COUNT} more{" "}
                  {featured.length - INITIAL_COUNT === 1 ? "project" : "projects"}
                </>
              )}
            </button>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
