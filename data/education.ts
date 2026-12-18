export interface EducationEntry {
  id: string;
  period: string;
  year: string;
  title: string;
  institution: string;
  status?: "ongoing" | "completed";
  details: readonly string[];
  /** Emphasised on the About page timeline. */
  highlight?: boolean;
}

/**
 * Academic information transcribed from the supplied CV.
 * Residential address, examination index numbers and reference details
 * are intentionally excluded from the website.
 */
export const education: readonly EducationEntry[] = [
  {
    id: "edu-hnd-network",
    period: "2024 — 2026",
    year: "2024",
    title: "Higher National Diploma in Network Engineering",
    institution: "National Institute of Business Management (NIBM)",
    status: "ongoing",
    highlight: true,
    details: [
      "Full-time two-year programme, currently in the second year",
      "Cisco Packet Tracer, troubleshooting and work with real-world devices",
      "System administration and Linux",
    ],
  },
  {
    id: "edu-web-dev",
    period: "2026",
    year: "2026",
    title: "Certificate Course in Web Development",
    institution: "Ideacade Campus",
    status: "completed",
    highlight: true,
    details: [
      "Three-month programme",
      "Web development using WordPress, WooCommerce and Figma with real-world examples",
    ],
  },
  {
    id: "edu-dip-cs",
    period: "2021 — 2022",
    year: "2021",
    title: "Diploma Course in Computer Science",
    institution: "Technologist Career Association Sri Lanka (SLTCA)",
    status: "completed",
    details: ["MS Office, Adobe Photoshop, video editing and graphic design"],
  },
];

export const languages = ["English", "Sinhala"] as const;
