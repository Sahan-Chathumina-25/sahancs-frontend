import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Sahan Chathumina — Full-Stack Web Developer. Email, WhatsApp, GitHub and LinkedIn.",
  alternates: { canonical: "/contact" },
};

const channels = [
  { label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { label: "WhatsApp", value: siteConfig.whatsapp, href: siteConfig.whatsappHref },
  { label: "GitHub", value: "@Sahan-Chathumina-25", href: siteConfig.github },
  { label: "LinkedIn", value: "Sahan Chathumina", href: siteConfig.linkedin },
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        index="04"
        label="Contact"
        title={
          <>
            LET&apos;S
            <br />
            TALK<span className="text-purple">.</span>
          </>
        }
        lead="Have a project in mind, a role to fill, or a question? Send a message and I'll get back to you."
      />

      <section className="section-sm">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <SectionHeading
                eyebrow="Direct"
                title={
                  <>
                    OTHER WAYS
                    <br />
                    TO REACH ME<span className="text-purple">.</span>
                  </>
                }
              />

              <ul className="mt-9 border-t border-line">
                {channels.map((channel) => (
                  <li key={channel.label} className="border-b border-line">
                    <a
                      href={channel.href}
                      {...(channel.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="group flex items-baseline justify-between gap-4 py-4"
                    >
                      <span className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-muted">
                        {channel.label}
                      </span>
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors group-hover:text-purple">
                        {channel.value}
                        <ArrowUpRight
                          aria-hidden="true"
                          size={13}
                          className="opacity-0 transition-opacity group-hover:opacity-100"
                        />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <p className="mt-7 max-w-[38ch] text-sm leading-relaxed text-ink/70">
                Based in Sri Lanka and available for remote work. Messages are
                usually answered within a day.
              </p>
            </Reveal>

            <Reveal delay={90} className="lg:col-span-7 lg:col-start-6">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
