import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education, languages } from "@/data/education";
import { cn } from "@/lib/utils";

export function EducationSection() {
  return (
    <section className="section-sm">
      <div className="container-site">
        <Reveal className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Education"
            title={
              <>
                ACADEMIC
                <br />
                BACKGROUND<span className="text-purple">.</span>
              </>
            }
          />
          <p className="flex flex-wrap items-center gap-3 pb-2 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-muted">
            Languages
            {languages.map((language) => (
              <span key={language} className="chip">
                {language}
              </span>
            ))}
          </p>
        </Reveal>

        <ul className="mt-12 border-t border-line md:mt-16">
          {education.map((entry, index) => (
            <Reveal
              as="li"
              key={entry.id}
              delay={index * 50}
              className="grid gap-4 border-b border-line py-7 md:grid-cols-12 md:gap-6 md:py-9"
            >
              <div className="md:col-span-3">
                <span className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-muted">
                  {entry.period}
                </span>
              </div>

              <div className="md:col-span-6">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="display text-[1.5rem] md:text-[1.75rem]">
                    {entry.title}
                  </h3>
                  {entry.status ? (
                    <span
                      className={cn(
                        "chip",
                        entry.status === "ongoing" && "chip-purple",
                      )}
                    >
                      {entry.status === "ongoing" ? "In progress" : "Completed"}
                    </span>
                  ) : null}
                </div>

                <p className="mt-2 text-sm leading-relaxed text-ink/70 md:text-base">
                  {entry.institution}
                </p>

                <ul className="mt-3 flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:gap-x-5">
                  {entry.details.map((detail) => (
                    <li
                      key={detail}
                      className="text-[0.8125rem] leading-relaxed text-muted"
                    >
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="hidden justify-end md:col-span-3 md:flex">
                <span className="display text-5xl outline-type">
                  {entry.year}
                </span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
