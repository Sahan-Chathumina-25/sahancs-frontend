import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ChipProps {
  children: ReactNode;
  tone?: "default" | "purple" | "blue";
  className?: string;
}

export function Chip({ children, tone = "default", className }: ChipProps) {
  return (
    <span
      className={cn(
        "chip",
        tone === "purple" && "chip-purple",
        tone === "blue" && "chip-blue",
        className,
      )}
    >
      {children}
    </span>
  );
}

interface StatProps {
  number: string;
  label: string;
}

export function Stat({ number, label }: StatProps) {
  return (
    <div className="flex flex-col gap-1">
      <span className="display text-5xl text-purple">{number}</span>
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
        {label}
      </span>
    </div>
  );
}
