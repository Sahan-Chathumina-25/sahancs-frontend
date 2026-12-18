export type ProjectStatus = "published" | "draft";

export interface ProjectCaseStudy {
  /** Faithful summary drawn from supplied project information. */
  overview?: string;
  objectives?: string;
  role?: string;
  designProcess?: string;
  developmentProcess?: string;
  challenges?: string;
}

export interface Project {
  /** Stable unique identifier. */
  id: string;
  title: string;
  slug: string;
  /** One-line summary used on cards. */
  summary: string;
  /** Longer description used on cards and detail pages. */
  description: string;
  /** Primary image under /public. */
  thumbnail: string;
  /** Additional screenshots under /public (at least one). */
  gallery: string[];
  /** One or more niche slugs — a project is never duplicated per category. */
  categories: string[];
  technologies: string[];
  type: string;
  liveUrl?: string;
  caseStudy?: ProjectCaseStudy;
  featured: boolean;
  status: ProjectStatus;
}

export const projects: readonly Project[] = [
  {
    id: "prj-001",
    title: "Ceylon Brew House",
    slug: "ceylon-brew-house",
    summary:
      "An academic WordPress and WooCommerce café website for a luxury Sri Lankan café.",
    description:
      "An academic website development project for a luxury Sri Lankan café, built using WordPress, Elementor and WooCommerce. Includes responsive layouts and online shopping functionality.",
    thumbnail: "/images/projects/ceylon-brew-house.webp",
    gallery: [
      "/images/projects/ceylon-brew-house.webp",
      "/images/projects/ceylon-brew-house-2.webp",
    ],
    categories: ["cafe-restaurant", "ecommerce"],
    technologies: ["WordPress", "Elementor", "WooCommerce"],
    type: "Academic Project",
    liveUrl: "https://ceylonbrewhouse.cfd/",
    caseStudy: {
      overview:
        "A luxury Sri Lankan café brand taken from brief to a working online presence. The site presents the café identity, menu and atmosphere through responsive Elementor layouts, while WooCommerce handles the online shopping flow — product browsing through to checkout.",
    },
    featured: true,
    status: "published",
  },
  {
    id: "prj-002",
    title: "Personal Portfolio",
    slug: "personal-portfolio",
    summary:
      "My personal web development portfolio presenting professional identity, skills and selected work.",
    description:
      "A personal website project focused on presenting professional identity, development skills and selected work.",
    thumbnail: "/images/projects/personal-portfolio.webp",
    gallery: [
      "/images/projects/personal-portfolio.webp",
      "/images/projects/personal-portfolio-2.webp",
    ],
    categories: ["personal-portfolio"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    type: "Personal Project",
    liveUrl: "https://sahancs.dev/",
    caseStudy: {
      overview:
        "A responsive portfolio website showcasing skills, projects and professional background — designed and developed end to end as the centrepiece of my own professional identity, from art direction and typography through to build, accessibility and deployment.",
    },
    featured: true,
    status: "published",
  },
  {
    id: "prj-003",
    title: "Cybersecurity Research Platform",
    slug: "cybersecurity-research-platform",
    summary:
      "An independent technical research and documentation platform.",
    description:
      "A platform documenting cybersecurity research, vulnerability analysis and technical findings.",
    thumbnail: "/images/projects/cybersecurity-research-platform.webp",
    gallery: [
      "/images/projects/cybersecurity-research-platform.webp",
      "/images/projects/cybersecurity-research-platform-2.webp",
    ],
    categories: ["other-web-applications"],
    technologies: ["Jekyll", "GitHub Pages"],
    type: "Independent Research Project",
    liveUrl: "https://research.sahancs.is-a.dev/",
    caseStudy: {
      overview:
        "A documentation platform for independent security research — source-code audits, vulnerability analysis and technical findings published as structured, readable reports for a technical audience.",
    },
    featured: true,
    status: "published",
  },
];

/* ------------------------------------------------------------------ */
/* Selectors                                                           */
/* ------------------------------------------------------------------ */

export function getPublishedProjects(): readonly Project[] {
  return projects.filter((p) => p.status === "published");
}

export function getFeaturedProjects(): readonly Project[] {
  return getPublishedProjects().filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectsByCategory(slug: string): readonly Project[] {
  return getPublishedProjects().filter((p) => p.categories.includes(slug));
}

export function getProjectSlugs(): string[] {
  return getPublishedProjects().map((p) => p.slug);
}
