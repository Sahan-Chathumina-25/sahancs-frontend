"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowDown } from "lucide-react";

const PORTRAIT_SIZES =
  "(max-width: 640px) 78vw, (max-width: 1024px) 60vw, 460px";

/** Inline depth helper — keeps the float keyframes in sync via --z. */
function depth(z: number, extra = ""): CSSProperties {
  return {
    "--z": `${z}px`,
    transform: `translateZ(${z}px)${extra ? ` ${extra}` : ""}`,
  } as CSSProperties;
}

/**
 * Layered, perspective-based portrait composition.
 * Pointer tilt is written straight to CSS custom properties through a
 * rAF gate — no React re-render per frame. Static by default on touch
 * devices and whenever prefers-reduced-motion is set.
 */
export function HeroStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const plane = planeRef.current;
    if (!stage || !plane) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const noHover = window.matchMedia("(hover: none)");
    if (reduced.matches || noHover.matches) return;

    let frame = 0;

    const apply = (rx: number, ry: number) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        plane.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
        plane.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
      });
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;

      const ry = Math.max(-7, Math.min(7, (px - 0.5) * 15));
      const rx = Math.max(-5.5, Math.min(5.5, (0.5 - py) * 11));

      apply(rx, ry);
    };

    const onPointerLeave = () => apply(1.5, -5);

    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(frame);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="hero-stage relative mx-auto aspect-[4/5] w-full max-w-[540px] 2xl:max-w-[600px]"
    >
      <div ref={planeRef} className="hero-plane inset-0">
        {/* backdrop card */}
        <div
          aria-hidden="true"
          className="hero-layer inset-0 border border-line bg-surface"
          style={depth(-90)}
        >
          <div className="dot-grid absolute inset-0 opacity-70" />
        </div>

        {/* colour blocks */}
        <div
          aria-hidden="true"
          className="hero-layer left-0 top-[9%] h-[58%] w-[54%] bg-purple-soft"
          style={depth(-62)}
        />
        <div
          aria-hidden="true"
          className="hero-layer bottom-[7%] right-0 h-[38%] w-[44%] bg-blue-soft"
          style={depth(-48)}
        />

        {/* portrait */}
        <img
          src="/images/portrait-cutout-960.webp"
          srcSet="/images/portrait-cutout-400.webp 400w, /images/portrait-cutout-640.webp 640w, /images/portrait-cutout-960.webp 960w"
          sizes={PORTRAIT_SIZES}
          width={960}
          height={960}
          alt="Sahan Chathumina, Full-Stack Web Developer"
          decoding="async"
          fetchPriority="high"
          className="hero-layer bottom-0 left-1/2 h-[88%] w-auto max-w-none object-contain"
          style={
            {
              transform: "translate3d(-50%, 0, 18px)",
              filter: "drop-shadow(0 34px 44px rgba(34, 32, 43, 0.28))",
            } as CSSProperties
          }
        />

        {/* floating chips */}
        <span
          aria-hidden="true"
          className="hero-layer float-a left-[-6%] top-[15%] flex items-center gap-2 border border-line bg-surface px-3.5 py-2.5 text-[0.625rem] font-bold uppercase tracking-[0.18em] shadow-[0_14px_30px_-20px_rgba(34,32,43,0.5)]"
          style={depth(72)}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-purple" />
          WordPress
        </span>

        <span
          aria-hidden="true"
          className="hero-layer float-b right-[-4%] top-[42%] flex items-center gap-2 border border-line bg-surface px-3.5 py-2.5 text-[0.625rem] font-bold uppercase tracking-[0.18em] shadow-[0_14px_30px_-20px_rgba(34,32,43,0.5)]"
          style={depth(86)}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-blue" />
          Figma
        </span>

        <span
          aria-hidden="true"
          className="hero-layer float-a bottom-[14%] left-[-9%] flex items-center gap-2 border border-line bg-surface px-3.5 py-2.5 text-[0.625rem] font-bold uppercase tracking-[0.18em] shadow-[0_14px_30px_-20px_rgba(34,32,43,0.5)]"
          style={depth(78, "rotate(0deg)")}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-purple" />
          WooCommerce
        </span>

        {/* geometry */}
        <span
          aria-hidden="true"
          className="hero-layer right-[4%] top-[5%] h-20 w-20 rounded-full border-2 border-purple/45"
          style={depth(64)}
        />
        <span
          aria-hidden="true"
          className="hero-layer bottom-[6%] right-[12%] h-11 w-11 bg-blue"
          style={depth(92, "rotate(12deg)")}
        />
      </div>
    </div>
  );
}

export function HeroScrollCue() {
  return (
    <a
      href="#introduction"
      className="group inline-flex items-center gap-3 text-[0.65rem] font-bold uppercase tracking-[0.24em] text-muted transition-colors hover:text-ink"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface transition-colors group-hover:border-purple group-hover:text-purple">
        <ArrowDown aria-hidden="true" size={14} />
      </span>
      Scroll
    </a>
  );
}
