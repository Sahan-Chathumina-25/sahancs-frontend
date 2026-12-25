export type ProjectStatus = "published" | "draft";

/** A single screenshot asset with enough metadata to render without layout shift. */
export interface Screenshot {
  /** Path under /public. */
  src: string;
  alt: string;
  /** Short caption shown under gallery images and inside the lightbox. */
  caption: string;
  width: number;
  height: number;
}

/**
 * Device-grouped screenshot set. A device is only previewed when its array
 * exists and is non-empty — missing devices never render a placeholder.
 */
export interface ProjectScreens {
  /** Card / open-graph image (generated from the main desktop shot). */
  thumbnail: string;
  /** Desktop captures — the first entry is the main featured screenshot. */
  desktop: Screenshot[];
  mobile?: Screenshot[];
  tablet?: Screenshot[];
}

/** Case-study copy. Every field is optional and must stay factual. */
export interface ProjectCaseStudy {
  overview?: string;
  objectives?: string;
  contribution?: string;
  challenges?: string;
}

export interface Project {
  /** Stable unique identifier. */
  id: string;
  title: string;
  slug: string;
  /** One-line summary used on cards. */
  summary: string;
  /** Longer description used on detail pages. */
  description: string;
  /** Primary niche slug — drives the detail-page breadcrumb and related work. */
  category: string;
  /** Further niche slugs this project also belongs to. */
  additionalCategories: string[];
  /** Academic | Personal | Client | Independent (+ project wording). */
  type: string;
  screens: ProjectScreens;
  technologies: string[];
  liveUrl?: string;
  /** Display status, e.g. "Live". */
  statusLabel: string;
  featured: boolean;
  status: ProjectStatus;
  caseStudy?: ProjectCaseStudy;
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
    category: "cafe-restaurant",
    additionalCategories: ["ecommerce"],
    type: "Academic Project",
    screens: {
      thumbnail: "/projects/ceylon-brew-house/thumbnail.webp",
      desktop: [
        {
          src: "/projects/ceylon-brew-house/desktop-home.webp",
          alt: "Ceylon Brew House homepage — hero with the headline Discover the Taste of Ceylon",
          caption: "Home — Discover the Taste of Ceylon",
          width: 1600,
          height: 1000,
        },
        {
          src: "/projects/ceylon-brew-house/desktop-menu.webp",
          alt: "Ceylon Brew House menu page — Flavors Worth Savoring with category filters and menu items",
          caption: "Menu — Flavors Worth Savoring with category filters",
          width: 1600,
          height: 1000,
        },
      ],
    },
    technologies: ["WordPress", "Elementor", "WooCommerce"],
    liveUrl: "https://ceylonbrewhouse.cfd/",
    statusLabel: "Live",
    featured: true,
    status: "published",
    caseStudy: {
      overview:
        "A luxury Sri Lankan café brand taken from brief to a working online presence. The site presents the café identity, menu and atmosphere through responsive Elementor layouts, while WooCommerce handles the online shopping flow — product browsing through to checkout.",
      objectives:
        "Present the café's story, atmosphere and menu in one responsive WordPress site, and give visitors a direct path from browsing the menu to ordering online — product catalogue through to checkout — without the shop getting in the way of the reservation experience.",
      contribution:
        "Built the site end to end in WordPress with Elementor: page layouts for the home, story, menu and gallery sections, responsive behaviour across breakpoints, and the WooCommerce product, cart and checkout configuration.",
      challenges:
        "Balancing two jobs in one build — an atmospheric, image-led café presentation and a practical online shop — while keeping the Elementor layouts consistent and readable from wide desktop screens down to phones.",
    },
  },
  {
    id: "prj-002",
    title: "Sahan Personal Portfolio",
    slug: "personal-portfolio",
    summary:
      "My personal web development portfolio presenting professional identity, skills and selected work.",
    description:
      "A personal website project focused on presenting professional identity, development skills and selected work.",
    category: "personal-portfolio",
    additionalCategories: [],
    type: "Personal Project",
    screens: {
      thumbnail: "/projects/personal-portfolio/thumbnail.webp",
      desktop: [
        {
          src: "/projects/personal-portfolio/desktop-home.webp",
          alt: "Sahan personal portfolio homepage — Full-Stack Web Developer hero introduction",
          caption: "Home — Full-Stack Web Developer introduction",
          width: 1440,
          height: 900,
        },
        {
          src: "/projects/personal-portfolio/desktop-projects.webp",
          alt: "Sahan personal portfolio projects page — Selected work listed across seven niches",
          caption: "Projects — Selected work across seven niches",
          width: 1440,
          height: 1400,
        },
      ],
    },
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://sahancs.dev/",
    statusLabel: "Live",
    featured: true,
    status: "published",
    caseStudy: {
      overview:
        "A responsive portfolio website showcasing skills, projects and professional background — designed and developed end to end as the centrepiece of my own professional identity, from art direction and typography through to build, accessibility and deployment.",
      objectives:
        "Give recruiters and clients a single destination that answers who I am, what I build and which projects prove it — distinctive enough to be memorable, fast and accessible on every device, and straightforward to extend as new work ships.",
      contribution:
        "Owned the full build: art direction and typography, the component and content architecture in Next.js with TypeScript and Tailwind CSS, accessibility passes, and deployment.",
      challenges:
        "Setting a visual system that stays editorial and readable while carrying very large display type — generous whitespace, strict hierarchy — and keeping the site light and quick on mobile despite the full-screen imagery.",
    },
  },
  {
    id: "prj-003",
    title: "Cybersecurity Research Platform",
    slug: "cybersecurity-research-platform",
    summary:
      "An independent technical research and documentation platform.",
    description:
      "A platform documenting cybersecurity research, vulnerability analysis and technical findings.",
    category: "other-technical-projects",
    additionalCategories: [],
    type: "Independent Research Project",
    screens: {
      thumbnail: "/projects/cybersecurity-research-platform/thumbnail.webp",
      desktop: [
        {
          src: "/projects/cybersecurity-research-platform/desktop-home.webp",
          alt: "Cybersecurity research platform homepage — Explore the world of software security with research overview",
          caption: "Home — Explore the world of software security",
          width: 1600,
          height: 1000,
        },
        {
          src: "/projects/cybersecurity-research-platform/desktop-project.webp",
          alt: "Cybersecurity research platform project page — PHP php-src 8.7.0-dev audit record with scope and findings",
          caption: "Project record — PHP (php-src) 8.7.0-dev audit",
          width: 1600,
          height: 1000,
        },
      ],
    },
    technologies: ["Jekyll", "GitHub Pages"],
    liveUrl: "https://research.sahancs.is-a.dev/",
    statusLabel: "Live",
    featured: true,
    status: "published",
    caseStudy: {
      overview:
        "A documentation platform for independent security research — source-code audits, vulnerability analysis and technical findings published as structured, readable reports for a technical audience. The site presents audit records with scope, version pins, confirmed findings and disclosure status in a consistent format.",
      objectives:
        "Publish independent security research in a structured format — audit scope, confirmed findings and disclosure status laid out so technical readers can scan a record quickly without losing the evidence behind it.",
      contribution:
        "Built the platform on Jekyll hosted on GitHub Pages, and shaped the content structure — project records, finding tables and methodology pages — so research updates ship as plain Markdown commits.",
      challenges:
        "Presenting dense technical records — version pins, commit hashes, finding tables — without pages turning into walls of text, and keeping a static site easy to extend as the number of published findings grows.",
    },
  },
];

/* ------------------------------------------------------------------ */
/* Selectors                                                           */
/* ------------------------------------------------------------------ */

/** Primary category first, then additional categories — no duplicates. */
export function getProjectCategories(project: Project): string[] {
  return [project.category, ...project.additionalCategories];
}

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
  return getPublishedProjects().filter((p) =>
    getProjectCategories(p).includes(slug),
  );
}

export function getProjectSlugs(): string[] {
  return getPublishedProjects().map((p) => p.slug);
}

/** All gallery shots for a device, or [] when that device has none. */
export function getDeviceShots(
  project: Project,
  device: "desktop" | "mobile" | "tablet",
): Screenshot[] {
  if (device === "desktop") return project.screens.desktop;
  return project.screens[device] ?? [];
}

/** Devices that actually have screenshots — drives the preview tabs. */
export function getAvailableDevices(
  project: Project,
): Array<"desktop" | "mobile" | "tablet"> {
  return (["desktop", "mobile", "tablet"] as const).filter(
    (device) => getDeviceShots(project, device).length > 0,
  );
}

/** Every screenshot across devices, desktop first — used by the gallery. */
export function getAllShots(project: Project): Screenshot[] {
  return [
    ...project.screens.desktop,
    ...(project.screens.mobile ?? []),
    ...(project.screens.tablet ?? []),
  ];
}

/** Related work: published projects sharing the primary category (excluding self). */
export function getRelatedProjects(
  project: Project,
  limit = 2,
): readonly Project[] {
  const sameCategory = getPublishedProjects().filter(
    (p) =>
      p.slug !== project.slug &&
      getProjectCategories(p).includes(project.category),
  );
  const others = getPublishedProjects().filter(
    (p) => p.slug !== project.slug && !sameCategory.includes(p),
  );
  return [...sameCategory, ...others].slice(0, limit);
}
