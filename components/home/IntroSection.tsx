import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function IntroSection() {
  return (
    <section id="introduction" className="section-sm scroll-mt-24">
      <div className="container-site">
        <div className="grid gap-10 border-t border-line pt-10 md:pt-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Introduction"
              title={
                <>
                  A LITTLE
                  <br />
                  ABOUT ME<span className="text-purple">.</span>
                </>
              }
            />
          </Reveal>

          <Reveal delay={90} className="flex flex-col justify-between gap-8 lg:col-span-6 lg:col-start-7">
            <div className="flex flex-col gap-5">
              <p className="text-lg leading-relaxed text-ink/75 md:text-xl">
                I build websites that are modern, functional and visually
                engaging — from content-managed WordPress and WooCommerce stores
                to bespoke full-stack experiences.
              </p>
              <p className="text-base leading-relaxed text-ink/70">
                My background spans network engineering, Linux and
                cybersecurity research, which shapes how I approach front-end
                work: structured, secure and detail-oriented. Alongside
                development I work in Figma on interface design, and in graphic
                and video design for supporting creative work.
              </p>
            </div>

            <Link href="/about" className="arrow-link self-start">
              More about me
              <ArrowRight aria-hidden="true" size={15} strokeWidth={2.4} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
