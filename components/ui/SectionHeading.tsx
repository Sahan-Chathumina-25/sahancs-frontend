import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Use white text on charcoal surfaces. */
  tone?: "light" | "dark";
  align?: "start" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = "light",
  align = "start",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <span className={cn("eyebrow", tone === "dark" && "text-white/60")}>
        {eyebrow}
      </span>
      <h2
        className={cn(
          "display text-[clamp(2.5rem,6vw,4.75rem)]",
          tone === "dark" && "text-white",
        )}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={cn(
            "max-w-[54ch] text-base leading-relaxed md:text-lg",
            tone === "dark" ? "text-white/70" : "text-ink/70",
            align === "center" && "mx-auto",
          )}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}
