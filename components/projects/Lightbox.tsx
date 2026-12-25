"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Screenshot } from "@/data/projects";
import { lockBodyScroll, unlockBodyScroll } from "@/lib/scroll-lock";
import { cn } from "@/lib/utils";

interface LightboxProps {
  shots: Screenshot[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
  /** Accessible name, e.g. the project title. */
  label?: string;
}

/**
 * Full-screen screenshot lightbox — previous/next navigation, captions,
 * keyboard support (← → Esc) and a simple focus trap.
 */

/* No-op store: the client snapshot flips to true once the browser runs. */
const subscribeNoop = () => () => {};

export function Lightbox({
  shots,
  index,
  onIndexChange,
  onClose,
  label = "Screenshot",
}: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const total = shots.length;
  const shot = shots[index];

  /* Portal only after mount — document is unavailable during prerender. */
  const mounted = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );

  const go = useCallback(
    (delta: number) => {
      if (total === 0) return;
      onIndexChange((index + delta + total) % total);
    },
    [index, total, onIndexChange],
  );

  /* lock scroll + remember focus */
  useEffect(() => {
    restoreFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    lockBodyScroll();
    closeRef.current?.focus();

    return () => {
      unlockBodyScroll();
      restoreFocusRef.current?.focus();
    };
  }, []);

  /* keyboard: escape, arrows, tab trap */
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(-1);
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        go(1);
        return;
      }
      if (event.key === "Tab") {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
          "button, [href], [tabindex]:not([tabindex='-1'])",
        );
        if (!focusable || focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [go, onClose]);

  /* preload neighbours */
  useEffect(() => {
    for (const offset of [-1, 1]) {
      const neighbour = shots[(index + offset + total) % total];
      if (neighbour) new Image().src = neighbour.src;
    }
  }, [index, shots, total]);

  if (!shot || !mounted) return null;

  const counter = `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

  /* Portalled to <body> so no transformed ancestor can trap the fixed overlay. */
  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${label} — screenshot ${index + 1} of ${total}`}
      className="lightbox"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {/* top bar */}
      <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3.5 md:px-6">
        <span className="flex min-w-0 items-center gap-3 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-white/55">
          <span className="shrink-0 whitespace-nowrap text-white">
            {counter}
          </span>
          <span
            aria-hidden="true"
            className="h-px w-4 shrink-0 bg-white/25 sm:w-6"
          />
          <span className="truncate">{label}</span>
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close screenshot viewer"
          className="lightbox-btn !h-9 !w-9"
        >
          <X aria-hidden="true" size={16} strokeWidth={2.2} />
        </button>
      </div>

      {/* stage */}
      <div
        className="lightbox-stage"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        {total > 1 ? (
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous screenshot"
            className="lightbox-btn absolute left-3 top-1/2 -translate-y-1/2 md:left-6"
          >
            <ChevronLeft aria-hidden="true" size={18} strokeWidth={2.2} />
          </button>
        ) : null}

        <img
          key={shot.src}
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          decoding="async"
        />

        {total > 1 ? (
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next screenshot"
            className="lightbox-btn absolute right-3 top-1/2 -translate-y-1/2 md:right-6"
          >
            <ChevronRight aria-hidden="true" size={18} strokeWidth={2.2} />
          </button>
        ) : null}
      </div>

      {/* caption */}
      <div className="flex items-center justify-center gap-4 border-t border-white/10 px-4 py-3.5 text-center md:px-6">
        <p className="max-w-[70ch] text-sm text-white/75">{shot.caption}</p>
        {total > 1 ? (
          <div className="hidden gap-1.5 sm:flex" aria-hidden="true">
            {shots.map((item, i) => (
              <span
                key={item.src}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  i === index ? "w-5 bg-white/85" : "w-1.5 bg-white/30",
                )}
              />
            ))}
          </div>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}
