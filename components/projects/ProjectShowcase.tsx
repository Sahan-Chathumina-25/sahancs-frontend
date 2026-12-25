"use client";

import { useState } from "react";
import {
  Lock,
  Maximize2,
  Monitor,
  Smartphone,
  Tablet,
  type LucideIcon,
} from "lucide-react";
import { Lightbox } from "@/components/projects/Lightbox";
import {
  getAvailableDevices,
  getDeviceShots,
  type Project,
} from "@/data/projects";
import { cn } from "@/lib/utils";

type Device = "desktop" | "mobile" | "tablet";

const DEVICE_META: Record<Device, { label: string; icon: LucideIcon }> = {
  desktop: { label: "Desktop", icon: Monitor },
  mobile: { label: "Mobile", icon: Smartphone },
  tablet: { label: "Tablet", icon: Tablet },
};

interface ProjectShowcaseProps {
  project: Project;
  /** Eager-load the first desktop screenshot (primary visual). */
  priority?: boolean;
}

/**
 * Large screenshot presentation: refined browser window (desktop),
 * smartphone frame (mobile) and tablet frame — device tabs only appear
 * when screenshots for that device exist.
 */
export function ProjectShowcase({
  project,
  priority = false,
}: ProjectShowcaseProps) {
  const devices = getAvailableDevices(project);
  const [device, setDevice] = useState<Device>(devices[0] ?? "desktop");
  const [shotIndex, setShotIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const shots = getDeviceShots(project, device);
  const active = shots[Math.min(shotIndex, shots.length - 1)];
  const domain = project.liveUrl
    ? new URL(project.liveUrl).host.replace(/^www\./, "")
    : `${project.slug}.preview`;

  const selectDevice = (next: Device) => {
    setDevice(next);
    setShotIndex(0);
  };

  if (!active) return null;

  return (
    <div className="flex flex-col gap-5">
      {/* ---------------- device tabs ---------------- */}
      {devices.length > 1 ? (
        <div
          role="tablist"
          aria-label="Preview device"
          className="flex flex-wrap gap-2"
        >
          {devices.map((key) => {
            const Meta = DEVICE_META[key];
            const isActive = device === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectDevice(key)}
                className={cn(
                  "pill gap-2",
                  isActive && "border-purple bg-ink text-white",
                )}
              >
                <Meta.icon aria-hidden="true" size={13} strokeWidth={2} />
                {Meta.label}
              </button>
            );
          })}
        </div>
      ) : (
        <span className="flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-muted">
          <Monitor aria-hidden="true" size={13} strokeWidth={2} />
          {DEVICE_META[device].label} preview
        </span>
      )}

      {/* ---------------- stage ---------------- */}
      <div>
        {device === "desktop" ? (
          <div className="browser-frame">
            <div className="browser-bar" aria-hidden="true">
              <div className="browser-dots">
                <span className="browser-dot" />
                <span className="browser-dot" />
                <span className="browser-dot" />
              </div>
              <div className="browser-url">
                <Lock aria-hidden="true" size={10} strokeWidth={2.4} />
                <span>{domain}</span>
              </div>
              <div className="hidden w-12 sm:block" />
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(shotIndex)}
              aria-label={`Enlarge screenshot — ${active.caption}`}
              className="browser-viewport w-full cursor-zoom-in border-0 p-0"
            >
              <img
                src={active.src}
                alt={active.alt}
                width={active.width}
                height={active.height}
                loading={priority && shotIndex === 0 ? "eager" : "lazy"}
                fetchPriority={priority && shotIndex === 0 ? "high" : "auto"}
                decoding="async"
              />
            </button>
          </div>
        ) : null}

        {device === "mobile" ? (
          <div className="flex justify-center">
            <div className="phone-frame w-[min(19.5rem,72vw)]">
              <div className="phone-screen">
                <span className="phone-notch" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => setLightboxIndex(shotIndex)}
                  aria-label={`Enlarge screenshot — ${active.caption}`}
                  className="block w-full cursor-zoom-in border-0 bg-transparent p-0"
                >
                  <img
                    src={active.src}
                    alt={active.alt}
                    width={active.width}
                    height={active.height}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {device === "tablet" ? (
          <div className="flex justify-center">
            <div className="tablet-frame w-[min(42rem,90vw)]">
              <div className="tablet-screen">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(shotIndex)}
                  aria-label={`Enlarge screenshot — ${active.caption}`}
                  className="block w-full cursor-zoom-in border-0 bg-transparent p-0"
                >
                  <img
                    src={active.src}
                    alt={active.alt}
                    width={active.width}
                    height={active.height}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {/* caption + enlarge hint */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <p className="text-xs font-medium leading-relaxed text-muted">
            {active.caption}
          </p>
          <button
            type="button"
            onClick={() => setLightboxIndex(shotIndex)}
            className="flex items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-muted transition-colors hover:text-purple"
          >
            <Maximize2 aria-hidden="true" size={12} strokeWidth={2.2} />
            Click to enlarge
          </button>
        </div>
      </div>

      {/* ---------------- thumbnail strip ---------------- */}
      {shots.length > 1 ? (
        <ul
          className="flex flex-wrap gap-3"
          aria-label={`${DEVICE_META[device].label} screenshots`}
        >
          {shots.map((shot, i) => {
            const isActive = i === shotIndex;
            return (
              <li key={shot.src}>
                <button
                  type="button"
                  onClick={() => setShotIndex(i)}
                  aria-pressed={isActive}
                  aria-label={`Show screenshot ${i + 1}: ${shot.caption}`}
                  className={cn(
                    "block h-16 w-24 overflow-hidden border bg-surface transition-all sm:h-[4.5rem] sm:w-28",
                    isActive
                      ? "border-purple shadow-[0_0_0_3px_rgba(118,82,197,0.18)]"
                      : "border-line opacity-70 hover:opacity-100",
                  )}
                >
                  <img
                    src={shot.src}
                    alt=""
                    width={shot.width}
                    height={shot.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}

      {/* ---------------- lightbox ---------------- */}
      {lightboxIndex !== null ? (
        <Lightbox
          shots={shots}
          index={Math.min(lightboxIndex, shots.length - 1)}
          onIndexChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
          label={`${project.title} — ${DEVICE_META[device].label}`}
        />
      ) : null}
    </div>
  );
}
