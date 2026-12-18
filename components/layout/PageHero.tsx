import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Editorial index for the meta row, e.g. "01". */
  index: string;
  /** Page name shown next to the index. */
  label: string;
}

/**
 * Shared masthead for the inner pages — mirrors the home hero's
 * eyebrow / display headline / meta rule so every route opens consistently.
 */
export function PageHero({ eyebrow, title, lead, index, label }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pb-10 pt-28 md:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-gradient-to-b from-surface to-transparent"
      />

      <div className="container-site grid items-end gap-9 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <span className="eyebrow eyebrow-dot">{eyebrow}</span>
          <h1 className="display mt-7 text-[clamp(2.75rem,7vw,6rem)]">{title}</h1>
        </Reveal>

        {lead ? (
          <Reveal delay={90} className="lg:col-span-5 lg:pb-2">
            <p className="max-w-[46ch] text-base leading-relaxed text-ink/70 md:text-lg">
              {lead}
            </p>
          </Reveal>
        ) : null}
      </div>

      <div className="container-site mt-10 flex items-center justify-between gap-6 border-t border-line pt-6 md:mt-14">
        <span className="flex items-center gap-3 text-[0.65rem] font-bold uppercase tracking-[0.24em] text-muted">
          <span className="text-purple">{index}</span>
          <span aria-hidden="true" className="h-px w-8 bg-line" />
          {label}
        </span>
        <span className="hidden text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-muted sm:block">
          Portfolio — 2026
        </span>
      </div>
    </section>
  );
}
