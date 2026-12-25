"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { lockBodyScroll, unlockBodyScroll } from "@/lib/scroll-lock";

type PreloaderPhase = "intro" | "leaving" | "gone";

/**
 * Full-screen logo loading screen.
 * Plays the stitch logo intro once (neon outline draw → logo reveal →
 * star flare → shimmer sweep → exit), then fades out and unmounts.
 */
export function Preloader() {
  const [phase, setPhase] = useState<PreloaderPhase>("intro");
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    lockBodyScroll();
    /* The finish timer and the effect cleanup can both fire — release once. */
    let released = false;
    const release = () => {
      if (released) return;
      released = true;
      unlockBodyScroll();
    };

    let disposed = false;
    let started = false;
    let finished = false;
    let leaveTimer: ReturnType<typeof setTimeout> | undefined;
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;
    let timeline: anime.AnimeTimelineInstance | null = null;

    const finish = () => {
      if (disposed || finished) return;
      finished = true;
      setPhase("leaving");
      leaveTimer = setTimeout(() => {
        if (disposed) return;
        setPhase("gone");
        release();
      }, 1050);
    };

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const play = () => {
      if (disposed || started) return;
      started = true;

      stage.querySelectorAll<SVGPathElement>(".preloader-stroke").forEach((path) => {
        const length = path.getTotalLength();
        path.style.strokeDasharray = `${length}`;
        path.style.strokeDashoffset = `${length}`;
        path.style.opacity = "1";
      });

      timeline = anime
        .timeline({ autoplay: true, complete: finish })
        .add(
          {
            targets: "#preloader-aura",
            opacity: [0, 0.9],
            scale: [0.75, 1.06],
            duration: 1200,
            easing: "easeOutQuad",
          },
          0,
        )
        .add(
          {
            targets: "#preloader-wire-upper",
            strokeDashoffset: [anime.setDashoffset, 0],
            duration: 1250,
            easing: "easeInOutQuart",
          },
          100,
        )
        .add(
          {
            targets: "#preloader-wire-lower",
            strokeDashoffset: [anime.setDashoffset, 0],
            duration: 1350,
            easing: "easeInOutQuart",
          },
          260,
        )
        .add(
          {
            targets: "#preloader-wire-star",
            strokeDashoffset: [anime.setDashoffset, 0],
            duration: 650,
            easing: "easeInOutQuart",
          },
          950,
        )
        .add(
          {
            targets: "#preloader-logo-img",
            opacity: [0, 1],
            scale: [0.985, 1],
            duration: 750,
            easing: "easeInOutQuart",
          },
          1150,
        )
        .add(
          {
            targets: ".preloader-stroke",
            opacity: [1, 0],
            duration: 450,
            easing: "easeOutQuad",
          },
          1250,
        )
        .add(
          {
            targets: "#preloader-flare",
            opacity: [0, 0.95, 0],
            scale: [0, 1.25, 0.4],
            duration: 780,
            easing: "easeOutExpo",
          },
          1480,
        )
        .add(
          {
            targets: "#preloader-shimmer",
            opacity: [0, 1, 1, 0],
            translateX: [0, 620],
            duration: 920,
            easing: "easeInOutSine",
          },
          1740,
        )
        .add(
          {
            targets: "#preloader-logo-wrap",
            scale: [1, 1.04, 0.12],
            opacity: [1, 1, 0],
            filter: ["blur(0px)", "blur(0px)", "blur(6px)"],
            duration: 700,
            easing: "cubicBezier(0.4, 0, 0.2, 1)",
          },
          2660,
        )
        .add(
          {
            targets: "#preloader-aura",
            opacity: [0.9, 0],
            scale: [1.06, 0.3],
            duration: 700,
            easing: "cubicBezier(0.4, 0, 0.2, 1)",
          },
          2640,
        );

      fadeTimer = setTimeout(finish, 3010);
    };

    if (reduceMotion) {
      const logo = stage.querySelector<HTMLElement>("#preloader-logo-img");
      if (logo) {
        logo.style.opacity = "1";
        logo.style.transform = "none";
      }
      leaveTimer = setTimeout(finish, 700);
    } else {
      const img = stage.querySelector<HTMLImageElement>("#preloader-logo-img");
      const ready =
        img && !img.complete && typeof img.decode === "function"
          ? img.decode().catch(() => undefined)
          : Promise.resolve();
      const readyTimer = setTimeout(play, 1500);
      void ready.then(() => {
        clearTimeout(readyTimer);
        play();
      });
    }

    return () => {
      disposed = true;
      if (leaveTimer) clearTimeout(leaveTimer);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (timeline) timeline.pause();
      release();
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      ref={stageRef}
      className={phase === "leaving" ? "preloader is-leaving" : "preloader"}
      aria-hidden="true"
    >
      <div className="preloader-stage">
        <div className="preloader-geo-lavender" />
        <div className="preloader-geo-blue" />
        <div className="preloader-geo-ring" />
        <div className="preloader-geo-square" />

        <div className="preloader-aura" id="preloader-aura" />

        <div className="preloader-logo-wrap" id="preloader-logo-wrap">
          <img
            id="preloader-logo-img"
            className="preloader-logo-img"
            src="/images/logo.png"
            alt=""
            width={760}
            height={683}
            decoding="async"
          />

          <div className="preloader-shimmer-mask">
            <div className="preloader-shimmer-track" id="preloader-shimmer">
              <div className="preloader-shimmer-beam" />
            </div>
          </div>

          <div className="preloader-flare" id="preloader-flare" />

          <svg id="preloader-wireframe" viewBox="0 0 1323 1189" xmlns="http://www.w3.org/2000/svg">
          <defs>
          <linearGradient id="grad-wire" x1="200" y1="900" x2="1150" y2="250" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#c026d3"></stop>
          <stop offset="48%" stopColor="#764be0"></stop>
          <stop offset="100%" stopColor="#0284c7"></stop>
          </linearGradient>
          <filter id="neon-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" result="blur-wide"></feGaussianBlur>
          <feGaussianBlur stdDeviation="2.2" result="blur-tight"></feGaussianBlur>
          <feMerge>
          <feMergeNode in="blur-wide"></feMergeNode>
          <feMergeNode in="blur-tight"></feMergeNode>
          <feMergeNode in="SourceGraphic"></feMergeNode>
          </feMerge>
          </filter>
          </defs>
          
          <g filter="url(#neon-glow)">
          {/* Upper S entry outline */}
          <path id="preloader-wire-upper" className="preloader-stroke" stroke="url(#grad-wire)" strokeWidth="5.5" d="M 1013.0,244.0 C 1013.0,244.0 696.0,243.7 622.0,245.0 C 548.0,246.3 586.3,248.2 569.0,252.0 C 551.7,255.8 533.2,262.0 518.0,268.0 C 502.8,274.0 491.0,280.3 478.0,288.0 C 465.0,295.7 451.8,304.5 440.0,314.0 C 428.2,323.5 416.3,334.8 407.0,345.0 C 397.7,355.2 391.5,362.7 384.0,375.0 C 376.5,387.3 367.0,406.3 362.0,419.0 C 357.0,431.7 355.5,440.0 354.0,451.0 C 352.5,462.0 351.7,473.5 353.0,485.0 C 354.3,496.5 358.7,510.7 362.0,520.0 C 365.3,529.3 368.2,533.5 373.0,541.0 C 377.8,548.5 383.0,556.2 391.0,565.0 C 399.0,573.8 410.5,585.5 421.0,594.0 C 431.5,602.5 442.8,609.7 454.0,616.0 C 465.2,622.3 477.5,627.7 488.0,632.0 C 498.5,636.3 497.2,636.2 517.0,642.0 C 536.8,647.8 590.0,663.0 607.0,667.0 C 624.0,671.0 588.8,678.7 619.0,666.0 C 649.2,653.3 742.7,611.8 788.0,591.0 C 833.3,570.2 891.0,541.0 891.0,541.0 C 891.0,541.0 818.8,524.0 772.0,514.0 C 725.2,504.0 643.8,488.3 610.0,481.0 C 576.2,473.7 579.3,473.5 569.0,470.0 C 558.7,466.5 554.2,464.3 548.0,460.0 C 541.8,455.7 535.2,447.8 532.0,444.0 C 528.8,440.2 529.7,440.0 529.0,437.0 C 528.3,434.0 527.8,429.2 528.0,426.0 C 528.2,422.8 528.7,421.0 530.0,418.0 C 531.3,415.0 531.8,411.8 536.0,408.0 C 540.2,404.2 549.0,397.8 555.0,395.0 C 561.0,392.2 532.5,391.7 572.0,391.0 C 611.5,390.3 752.5,391.3 792.0,391.0 C 831.5,390.7 804.0,390.2 809.0,389.0 C 814.0,387.8 822.0,384.0 822.0,384.0 C 822.0,384.0 835.3,390.7 841.0,392.0 C 846.7,393.3 852.5,392.3 856.0,392.0 C 859.5,391.7 858.3,392.2 862.0,390.0 C 865.7,387.8 858.3,397.5 878.0,379.0 C 897.7,360.5 957.5,301.5 980.0,279.0 C 1002.5,256.5 1013.0,244.0 1013.0,244.0 Z"></path>
          
          {/* Lower S + Orbit entry outline */}
          <path id="preloader-wire-lower" className="preloader-stroke" stroke="url(#grad-wire)" strokeWidth="5.5" d="M 1104.0,398.0 C 1104.0,398.0 1094.7,385.2 1086.0,380.0 C 1077.3,374.8 1063.5,370.0 1052.0,367.0 C 1040.5,364.0 1035.0,362.3 1017.0,362.0 C 999.0,361.7 944.0,365.0 944.0,365.0 C 944.0,365.0 977.2,366.2 990.0,368.0 C 1002.8,369.8 1011.5,371.7 1021.0,376.0 C 1030.5,380.3 1047.0,394.0 1047.0,394.0 L 1055.0,418.0 C 1055.0,418.0 1052.7,432.0 1047.0,441.0 C 1041.3,450.0 1033.0,460.8 1021.0,472.0 C 1009.0,483.2 991.2,496.7 975.0,508.0 C 958.8,519.3 947.8,526.7 924.0,540.0 C 900.2,553.3 864.0,572.3 832.0,588.0 C 800.0,603.7 782.2,613.3 732.0,634.0 C 681.8,654.7 578.7,694.5 531.0,712.0 C 483.3,729.5 475.7,730.7 446.0,739.0 C 416.3,747.3 375.7,757.7 353.0,762.0 C 330.3,766.3 321.5,766.2 310.0,765.0 C 298.5,763.8 284.0,755.0 284.0,755.0 L 277.0,746.0 L 275.0,732.0 C 275.0,732.0 278.7,719.2 282.0,713.0 C 285.3,706.8 284.8,705.3 295.0,695.0 C 305.2,684.7 322.8,666.3 343.0,651.0 C 363.2,635.7 416.0,603.0 416.0,603.0 C 416.0,603.0 354.5,632.7 329.0,648.0 C 303.5,663.3 281.3,679.2 263.0,695.0 C 244.7,710.8 228.2,731.0 219.0,743.0 C 209.8,755.0 208.0,767.0 208.0,767.0 L 209.0,789.0 L 226.0,804.0 C 226.0,804.0 239.5,808.5 250.0,809.0 C 260.5,809.5 273.2,809.0 289.0,807.0 C 304.8,805.0 308.0,806.8 345.0,797.0 C 382.0,787.2 454.3,767.0 511.0,748.0 C 567.7,729.0 685.0,683.0 685.0,683.0 C 685.0,683.0 794.3,708.7 819.0,716.0 C 843.7,723.3 829.7,723.3 833.0,727.0 C 836.3,730.7 837.8,733.7 839.0,738.0 C 840.2,742.3 840.8,747.8 840.0,753.0 C 839.2,758.2 837.8,763.5 834.0,769.0 C 830.2,774.5 817.0,786.0 817.0,786.0 C 817.0,786.0 836.2,795.2 784.0,797.0 C 731.8,798.8 553.5,796.5 504.0,797.0 C 454.5,797.5 496.7,796.0 487.0,800.0 C 477.3,804.0 473.3,799.2 446.0,821.0 C 418.7,842.8 323.0,931.0 323.0,931.0 C 323.0,931.0 715.7,932.2 804.0,931.0 C 892.3,929.8 837.7,927.7 853.0,924.0 C 868.3,920.3 880.5,916.8 896.0,909.0 C 911.5,901.2 932.2,888.0 946.0,877.0 C 959.8,866.0 969.0,856.5 979.0,843.0 C 989.0,829.5 1000.0,810.5 1006.0,796.0 C 1012.0,781.5 1014.3,771.3 1015.0,756.0 C 1015.7,740.7 1014.0,719.8 1010.0,704.0 C 1006.0,688.2 997.2,672.0 991.0,661.0 C 984.8,650.0 979.8,645.3 973.0,638.0 C 966.2,630.7 962.2,625.7 950.0,617.0 C 937.8,608.3 900.0,586.0 900.0,586.0 C 900.0,586.0 985.8,539.0 1013.0,522.0 C 1040.2,505.0 1050.5,494.7 1063.0,484.0 C 1075.5,473.3 1081.3,466.3 1088.0,458.0 C 1094.7,449.7 1099.8,440.3 1103.0,434.0 C 1106.2,427.7 1106.8,426.0 1107.0,420.0 C 1107.2,414.0 1104.0,398.0 1104.0,398.0 Z"></path>
          
          {/* 4-Point Star entry outline */}
          <path id="preloader-wire-star" className="preloader-stroke" stroke="#0284c7" strokeWidth="5.0" d="M 1136.0,233.0 Q 1141.0,316.0 1220.0,323.0 Q 1141.0,330.0 1136.0,417.0 Q 1131.0,330.0 1051.0,323.0 Q 1131.0,316.0 1136.0,233.0 Z"></path>
          </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
