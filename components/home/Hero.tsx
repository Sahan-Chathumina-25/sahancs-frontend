import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HeroScrollCue, HeroStage } from "./HeroStage";
import { siteConfig } from "@/data/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-10 pt-28 md:pt-32 lg:pb-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-gradient-to-b from-surface to-transparent"
      />

      <div className="container-site grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8 xl:gap-16">
        <div className="max-w-[38rem]">
          <span className="eyebrow eyebrow-dot">Hello, I&apos;m Sahan</span>

          <h1 className="display mt-7 text-[clamp(2.75rem,7vw,6.5rem)]">
            FULL-STACK
            <br />
            WEB DEVELOPER<span className="text-purple">.</span>
          </h1>

          <p className="mt-7 max-w-[46ch] text-base leading-relaxed text-ink/70 md:text-lg">
            {siteConfig.tagline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="/projects" variant="primary">
              Explore my work
              <ArrowRight aria-hidden="true" size={15} strokeWidth={2.4} />
            </Button>
            <Button href="/contact" variant="outline">
              Let&apos;s talk
            </Button>
          </div>
        </div>

        <HeroStage />
      </div>

      <div className="container-site mt-10 flex items-center justify-between gap-6 border-t border-line pt-6 lg:mt-12">
        <HeroScrollCue />
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-muted">
          Portfolio — 2026
        </p>
      </div>
    </section>
  );
}
