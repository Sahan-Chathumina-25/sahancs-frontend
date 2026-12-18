import type { CSSProperties } from "react";
import { ArrowDownToLine, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";

export function AboutStory() {
  return (
    <section className="section-sm">
      <div className="container-site">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px]">
              <div
                aria-hidden="true"
                className="absolute inset-0 border border-line bg-surface"
              >
                <div className="dot-grid absolute inset-0 opacity-70" />
              </div>
              <div
                aria-hidden="true"
                className="absolute left-0 top-[8%] h-[56%] w-[52%] bg-purple-soft"
              />
              <span
                aria-hidden="true"
                className="absolute right-[6%] top-[6%] h-16 w-16 rounded-full border-2 border-purple/40"
              />
              <img
                src="/images/portrait-cutout-960.webp"
                srcSet="/images/portrait-cutout-400.webp 400w, /images/portrait-cutout-640.webp 640w, /images/portrait-cutout-960.webp 960w"
                sizes="(max-width: 1024px) 78vw, 420px"
                width={960}
                height={960}
                alt={`${siteConfig.fullName} — ${siteConfig.title}`}
                loading="lazy"
                decoding="async"
                className="absolute bottom-0 left-1/2 h-[88%] w-auto max-w-none -translate-x-1/2 object-contain"
                style={
                  {
                    filter: "drop-shadow(0 28px 38px rgba(34, 32, 43, 0.26))",
                  } as CSSProperties
                }
              />
            </div>
          </Reveal>

          <Reveal
            delay={90}
            className="flex flex-col justify-center gap-7 lg:col-span-6 lg:col-start-7"
          >
            <SectionHeading
              eyebrow="Story"
              title={
                <>
                  BEHIND
                  <br />
                  THE CODE<span className="text-purple">.</span>
                </>
              }
            />

            <div className="flex flex-col gap-5">
              <p className="text-lg leading-relaxed text-ink/75 md:text-xl">
                I&apos;m Sahan Chathumina, a Full-Stack Web Developer building
                modern, functional and visually engaging digital experiences —
                from content-managed WordPress and WooCommerce stores to bespoke
                front-end work.
              </p>
              <p className="text-base leading-relaxed text-ink/70">
                My route into technology started with a Diploma in Computer
                Science. I&apos;m currently completing a Higher National Diploma
                in Network Engineering at NIBM alongside a Certificate Course in
                Web Development at Ideacade Campus.
              </p>
              <p className="text-base leading-relaxed text-ink/70">
                Networking, Linux and cybersecurity research shape how I approach
                front-end work: structured, secure and detail-oriented. I design
                interfaces in Figma before writing code, and use graphic and
                video design to support the creative side of each project.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Button
                href={siteConfig.cvHref}
                download="Sahan-Chathumina-CV.pdf"
                variant="outline"
              >
                <ArrowDownToLine aria-hidden="true" size={14} strokeWidth={2.2} />
                Download CV
              </Button>
              <Button href="/contact" variant="primary">
                Let&apos;s talk
                <ArrowRight aria-hidden="true" size={15} strokeWidth={2.4} />
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
