import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { journey } from "@/data/journey";
import { cn } from "@/lib/utils";

export function JourneySection() {
  return (
    <section className="section">
      <div className="container-site">
        <div className="grid gap-10 border-t border-line pt-10 md:pt-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <SectionHeading
              eyebrow="Journey"
              title={
                <>
                  MY
                  <br />
                  PATH<span className="text-purple">.</span>
                </>
              }
              lead="From a maths-heavy schooling in Kegalle to network engineering and full-stack web development — the steps that brought me here."
            />
          </Reveal>

          <ul className="border-t border-line lg:col-span-7 lg:col-start-6">
            {journey.map((entry, index) => (
              <Reveal
                as="li"
                key={entry.id}
                delay={index * 60}
                className="grid gap-3 border-b border-line py-7 md:grid-cols-12 md:gap-6 md:py-9"
              >
                <div className="flex items-center gap-3 md:col-span-3">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-1.5 w-1.5 shrink-0 rounded-full",
                      entry.highlight ? "bg-purple" : "bg-line",
                    )}
                  />
                  <span className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-muted">
                    {entry.year}
                  </span>
                </div>

                <div className="md:col-span-9">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
                    <h3 className="display text-[1.5rem] md:text-[1.75rem]">
                      {entry.title}
                    </h3>
                    {entry.tag ? <span className="chip">{entry.tag}</span> : null}
                  </div>
                  <p className="mt-2.5 max-w-[58ch] text-sm leading-relaxed text-ink/70 md:text-base">
                    {entry.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
