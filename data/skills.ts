export interface SkillGroup {
  id: string;
  number: string;
  title: string;
  description: string;
  skills: readonly string[];
}

/** Capability groups shown on the Expertise page. No invented proficiency levels. */
export const skillGroups: readonly SkillGroup[] = [
  {
    id: "web-development",
    number: "01",
    title: "Web Development",
    description:
      "Building modern, responsive websites end to end — from content-managed business sites to full-stack applications.",
    skills: [
      "Full-Stack Web Development",
      "WordPress",
      "Elementor",
      "WooCommerce",
    ],
  },
  {
    id: "ui-ux",
    number: "02",
    title: "UI/UX Design",
    description:
      "Designing clear, considered interfaces — structure, hierarchy and responsive behaviour decided before a line of code.",
    skills: ["Figma", "Interface Design", "Responsive Design"],
  },
  {
    id: "technical-knowledge",
    number: "03",
    title: "Technical Knowledge",
    description:
      "A grounding in the infrastructure behind the web — networks, systems and the security research that informs how I build.",
    skills: [
      "Networking",
      "Linux System Administration",
      "Cybersecurity Research",
    ],
  },
  {
    id: "creative-skills",
    number: "04",
    title: "Creative Skills",
    description:
      "Visual and motion craft that supports the development work — identity, imagery and campaign material.",
    skills: ["Graphic Design", "Video Editing", "Digital Marketing"],
  },
];

/** Compact capability strip used on the homepage. */
export const previewSkills: readonly string[] = [
  "WordPress",
  "Elementor",
  "WooCommerce",
  "Figma",
  "Web Development",
  "Networking",
  "Linux",
  "Cybersecurity Research",
];

/** Monogram shown beside each toolbox tile. */
export const skillIcons: Record<string, string> = {
  WordPress: "W",
  Elementor: "E",
  WooCommerce: "C",
  Figma: "F",
  "Web Development": "</>",
  Networking: "N",
  Linux: "L",
  "Cybersecurity Research": "S",
};

export interface Quality {
  id: string;
  title: string;
  description: string;
  icon: string;
}

/** Personal qualities drawn from the supplied CV's self-description. */
export const qualities: readonly Quality[] = [
  {
    id: "problem-solving",
    title: "Problem-solving",
    description:
      "Working through technical issues methodically — from debugging a layout to troubleshooting a network.",
    icon: "puzzle",
  },
  {
    id: "creativity",
    title: "Creativity",
    description:
      "Bringing visual and interactive ideas to life across design, video and front-end development.",
    icon: "sparkles",
  },
  {
    id: "teamwork",
    title: "Teamwork",
    description:
      "Strong teamwork skills developed through academic projects and collaborative learning.",
    icon: "users",
  },
  {
    id: "responsibility",
    title: "Responsibility",
    description:
      "Owning work from brief to delivery, and following through on commitments.",
    icon: "check-circle",
  },
  {
    id: "willingness-to-learn",
    title: "Willingness to learn",
    description:
      "A motivated, self-driven attitude — continuously learning new tools, stacks and techniques.",
    icon: "book-open",
  },
];
