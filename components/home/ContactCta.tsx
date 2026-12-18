import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/data/site";

export function ContactCta() {
  return (
    <section className="surface-dark">
      <div className="container-site section grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-16">
        <Reveal className="lg:col-span-7">
          <span className="eyebrow text-white/50">Contact</span>

          <h2 className="display mt-6 text-[clamp(2.5rem,7vw,5.75rem)] text-white">
            HAVE A PROJECT
            <br />
            IN MIND<span className="text-purple">?</span>
          </h2>

          <p className="mt-7 max-w-[34ch] text-lg leading-relaxed text-white/70 md:text-xl">
            Let&apos;s create{" "}
            <em className="serif-accent text-white">something meaningful</em>.
          </p>
        </Reveal>

        <Reveal
          delay={100}
          className="flex flex-col items-start gap-6 lg:col-span-5 lg:items-end"
        >
          <Button href="/contact" variant="light">
            Get in touch
            <ArrowRight aria-hidden="true" size={15} strokeWidth={2.4} />
          </Button>

          <a
            href={`mailto:${siteConfig.email}`}
            className="text-sm text-white/55 underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            or email {siteConfig.email}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
