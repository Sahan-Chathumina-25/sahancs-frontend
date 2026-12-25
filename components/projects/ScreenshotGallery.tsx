"use client";

import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { Lightbox } from "@/components/projects/Lightbox";
import type { Screenshot } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ScreenshotGalleryProps {
  shots: Screenshot[];
  /** Accessible name for the viewer, e.g. the project title. */
  label: string;
  className?: string;
}

/**
 * Click-to-enlarge screenshot grid — first shot featured, remaining shots
 * in a responsive grid. Opens the shared full-screen lightbox.
 */
export function ScreenshotGallery({
  shots,
  label,
  className,
}: ScreenshotGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (shots.length === 0) return null;

  return (
    <div className={className}>
      <ul
        className={cn(
          "grid gap-x-6 gap-y-8",
          shots.length > 1 && "sm:grid-cols-2",
        )}
      >
        {shots.map((shot, index) => (
          <li
            key={shot.src}
            className={cn(index === 0 && shots.length > 1 && "sm:col-span-2")}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(index)}
              aria-label={`Enlarge screenshot — ${shot.caption}`}
              className="shot"
            >
              <img
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                loading="lazy"
                decoding="async"
              />
              <span className="shot-zoom" aria-hidden="true">
                <Maximize2 size={11} strokeWidth={2.4} />
                Enlarge
              </span>
            </button>
            <p className="mt-3 flex items-baseline gap-3 text-xs font-medium leading-relaxed text-muted">
              <span className="text-[0.65rem] font-bold tracking-[0.16em] text-purple">
                {String(index + 1).padStart(2, "0")}
              </span>
              {shot.caption}
            </p>
          </li>
        ))}
      </ul>

      {lightboxIndex !== null ? (
        <Lightbox
          shots={shots}
          index={lightboxIndex}
          onIndexChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
          label={label}
        />
      ) : null}
    </div>
  );
}
