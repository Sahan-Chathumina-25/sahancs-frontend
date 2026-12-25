export interface ProjectCategory {
  /** Stable identifier used by project records and filters. */
  slug: string;
  /** Position in the niche showcase (01, 02, …). */
  number: string;
  /** Full niche title. */
  title: string;
  /** Short label used by the filter bar. */
  filterLabel: string;
  description: string;
  /** Icon key resolved by the UI (lucide icon name). */
  icon: string;
  /** Soft surface colour used by the niche preview panel. */
  tone: "purple" | "blue" | "ink";
}

export const categories: readonly ProjectCategory[] = [
  {
    slug: "cafe-restaurant",
    number: "01",
    title: "Café & Restaurant Websites",
    filterLabel: "Café & Restaurant",
    description:
      "Warm, appetising websites for cafés, restaurants and hospitality brands — menus, reservations and online ordering.",
    icon: "coffee",
    tone: "purple",
  },
  {
    slug: "ecommerce",
    number: "02",
    title: "E-commerce Websites",
    filterLabel: "E-commerce",
    description:
      "Online stores with product catalogues, cart flows and secure checkout built for real selling.",
    icon: "shopping-bag",
    tone: "blue",
  },
  {
    slug: "travel-tourism",
    number: "03",
    title: "Travel & Tourism Websites",
    filterLabel: "Travel & Tourism",
    description:
      "Destination-focused sites for tour operators, travel agencies and experience brands.",
    icon: "plane",
    tone: "blue",
  },
  {
    slug: "business-corporate",
    number: "04",
    title: "Business & Corporate Websites",
    filterLabel: "Business & Corporate",
    description:
      "Credible, conversion-minded websites for companies, professional services and growing teams.",
    icon: "building",
    tone: "purple",
  },
  {
    slug: "personal-portfolio",
    number: "05",
    title: "Personal & Portfolio Websites",
    filterLabel: "Personal & Portfolio",
    description:
      "Distinctive personal sites that present a professional identity, skills and selected work.",
    icon: "user",
    tone: "ink",
  },
  {
    slug: "landing-pages",
    number: "06",
    title: "Landing Pages",
    filterLabel: "Landing Pages",
    description:
      "Focused single-page experiences designed around one offer, one audience and one action.",
    icon: "layout",
    tone: "blue",
  },
  {
    slug: "other-web-applications",
    number: "07",
    title: "Other Web Applications",
    filterLabel: "Other Projects",
    description:
      "Technical platforms, research hubs, documentation systems and other bespoke web applications.",
    icon: "terminal",
    tone: "purple",
  },
  {
    slug: "other-technical-projects",
    number: "08",
    title: "Other Technical Projects",
    filterLabel: "Other Technical",
    description:
      "Independent technical projects, cybersecurity research, security tools, experiments, and engineering work that demonstrate technical knowledge and problem-solving skills.",
    icon: "shield",
    tone: "purple",
  },
];

export const categorySlugs = categories.map((c) => c.slug);

export function getCategory(slug: string): ProjectCategory | undefined {
  return categories.find((c) => c.slug === slug);
}
