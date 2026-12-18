import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillGroups } from "@/data/skills";

export function SkillGroups() {
  return (
    <section className="section-sm">
      <div className="container-site">
        <Reveal>
          <SectionHeading
            eyebrow="Capabilities"
            title={
              <>
                WHAT I DO
                <span className="text-purple">.</span>
              </>
            }
            lead="Four capability groups — development, design, infrastructure and the creative work that supports them."
          />
        </Reveal>

        <div className="mt-12 border-t border-line md:mt-16">
          {skillGroups.map((group, index) => (
            <Reveal
              key={group.id}
              delay={index * 70}
              className="grid gap-6 border-b border-line py-9 md:grid-cols-12 md:gap-8 md:py-12"
            >
              <div className="flex items-start gap-5 md:col-span-4">
                <span className="display shrink-0 text-4xl outline-type md:text-5xl">
                  {group.number}
                </span>
                <h2 className="display text-[clamp(1.75rem,3vw,2.5rem)]">
                  {group.title}
                </h2>
              </div>

              <div className="flex flex-col gap-5 md:col-span-8">
                <p className="max-w-[58ch] text-base leading-relaxed text-ink/70 md:text-lg">
                  {group.description}
                </p>
                <ul className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <li key={skill} className="chip">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
