import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ProjectBrowser } from "@/components/projects/ProjectBrowser";
import { ContactCta } from "@/components/home/ContactCta";
import { getPublishedProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected web development projects by Sahan Chathumina — café and restaurant sites, e-commerce builds, personal portfolios and bespoke web applications.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const count = getPublishedProjects().length;

  return (
    <>
      <PageHero
        eyebrow="Projects"
        index="02"
        label="Projects"
        title={
          <>
            SELECTED
            <br />
            WORK<span className="text-purple">.</span>
          </>
        }
        lead={`${count} published projects across seven niches — each one designed, built and shipped end to end.`}
      />

      <section className="section-sm">
        <div className="container-site">
          <Suspense fallback={null}>
            <ProjectBrowser />
          </Suspense>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
