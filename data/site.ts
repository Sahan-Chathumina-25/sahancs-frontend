export const siteConfig = {
  name: "S A H A N",
  fullName: "Sahan Chathumina",
  firstName: "Sahan",
  title: "Full-Stack Web Developer",
  tagline:
    "I'm Sahan Chathumina, a Full-Stack Web Developer passionate about building modern, functional and visually engaging digital experiences.",
  description:
    "Portfolio of Sahan Chathumina, a Full-Stack Web Developer building modern websites with WordPress, WooCommerce, Elementor and bespoke front-end development.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sahancs.dev",
  locale: "en_US",
  email: "chathuminacsahan25@gmail.com",
  whatsapp: "+94 72 935 1832",
  whatsappHref: "https://wa.me/94729351832",
  github: "https://github.com/Sahan-Chathumina-25",
  githubUsername: "Sahan-Chathumina-25",
  linkedin: "https://www.linkedin.com/in/sahan-chathumina-4a5723316/",
  cvHref: "/cv.pdf",
  contactEndpoint:
    process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ??
    "http://localhost:4000/api/contact",
} as const;

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Expertise", href: "/expertise" },
  { label: "Contact", href: "/contact" },
] as const;

export type NavItem = (typeof navItems)[number];
