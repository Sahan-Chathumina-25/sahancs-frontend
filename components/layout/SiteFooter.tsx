import Link from "next/link";
import { Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { navItems, siteConfig } from "@/data/site";

const socials = [
  { label: "GitHub", href: siteConfig.github, icon: GitHubIcon },
  { label: "LinkedIn", href: siteConfig.linkedin, icon: LinkedInIcon },
  {
    label: "WhatsApp",
    href: siteConfig.whatsappHref,
    icon: MessageCircle,
  },
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="surface-dark border-t border-white/10">
      <div className="container-site py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              href="/"
              aria-label={`${siteConfig.fullName} — home`}
              className="inline-block text-[2rem] uppercase leading-none tracking-[0.4em] transition-colors hover:text-purple"
              style={{ fontFamily: "var(--font-display)" }}
            >
              SAHAN
            </Link>
            <p className="mt-5 max-w-[34ch] text-sm leading-relaxed text-white/60">
              {siteConfig.fullName} — {siteConfig.title}. Building modern,
              functional and visually engaging digital experiences.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-purple"
            >
              <Mail aria-hidden="true" size={15} />
              {siteConfig.email}
              <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <h2 className="mb-5 text-[0.65rem] font-bold uppercase tracking-[0.28em] text-white/40">
              Navigation
            </h2>
            <ul className="flex flex-col gap-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm font-medium text-white/75 transition-colors hover:text-purple"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="mb-5 text-[0.65rem] font-bold uppercase tracking-[0.28em] text-white/40">
              Elsewhere
            </h2>
            <ul className="flex flex-col gap-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 text-sm font-medium text-white/75 transition-colors hover:text-purple"
                  >
                    <Icon aria-hidden="true" size={15} />
                    {label}
                    <ArrowUpRight
                      aria-hidden="true"
                      size={13}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href={siteConfig.cvHref}
                  download="Sahan-Chathumina-CV.pdf"
                  className="group inline-flex items-center gap-2.5 text-sm font-medium text-white/75 transition-colors hover:text-purple"
                >
                  Download CV
                  <ArrowUpRight
                    aria-hidden="true"
                    size={13}
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 text-[0.7rem] uppercase tracking-[0.16em] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.fullName}. All rights reserved.
          </p>
          <p>{siteConfig.name} — {siteConfig.title}</p>
        </div>
      </div>
    </footer>
  );
}
