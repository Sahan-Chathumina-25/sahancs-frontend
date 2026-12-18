import { previewSkills, skillIcons } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ToolboxSection() {
  return (
    <section className="section-sm">
      <div className="container-site">
        <div className="rounded-[3px] border border-line bg-surface p-8 md:p-12 lg:p-16">
          <Reveal>
            <SectionHeading
              eyebrow="Toolbox"
              title={
                <>
                  THE TOOLS
                  <br />I REACH FOR<span className="text-purple">.</span>
                </>
              }
              lead="Selected capabilities across development, design and infrastructure."
            />
          </Reveal>

          <ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line md:grid-cols-4">
            {previewSkills.map((skill, index) => (
              <Reveal
                as="li"
                key={skill}
                delay={(index % 4) * 60}
                className="group flex min-h-[124px] flex-col justify-between gap-4 bg-surface p-5 transition-colors duration-300 hover:bg-purple-soft/70 md:min-h-[140px] md:p-6"
              >
                <span className="text-[0.65rem] font-bold tracking-[0.2em] text-muted transition-colors group-hover:text-purple">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex items-end justify-between gap-3">
                  <span className="text-sm font-semibold leading-snug text-ink md:text-base">
                    {skill}
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-[0.7rem] text-line transition-colors group-hover:text-purple"
                  >
                    {skillIcons[skill] ?? "•"}
                  </span>
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
