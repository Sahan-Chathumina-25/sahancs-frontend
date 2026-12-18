import {
  BookOpen,
  CheckCircle2,
  Puzzle,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { qualities } from "@/data/skills";

const ICONS: Record<string, LucideIcon> = {
  puzzle: Puzzle,
  sparkles: Sparkles,
  users: Users,
  "check-circle": CheckCircle2,
  "book-open": BookOpen,
};

export function QualitiesSection() {
  return (
    <section className="bg-purple-soft">
      <div className="container-site section">
        <Reveal>
          <SectionHeading
            eyebrow="Qualities"
            title={
              <>
                WHAT I BRING
                <br />
                TO THE TABLE<span className="text-purple">.</span>
              </>
            }
            lead="Beyond the stack — the working habits behind every project."
          />
        </Reveal>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 md:mt-16">
          {qualities.map((quality, index) => {
            const Icon = ICONS[quality.icon] ?? Sparkles;
            return (
              <Reveal
                as="li"
                key={quality.id}
                delay={index * 60}
                className="card flex flex-col gap-3.5 p-6 md:p-7"
              >
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-purple-soft text-purple"
                >
                  <Icon size={19} strokeWidth={1.8} />
                </span>
                <h3 className="display text-[1.35rem]">{quality.title}</h3>
                <p className="text-sm leading-relaxed text-ink/70">
                  {quality.description}
                </p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
