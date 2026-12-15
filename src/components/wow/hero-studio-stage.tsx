"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type HeroStudioStageProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Multi-plane editorial hero stage with:
 * - Subtle warm tuff paper grain texture (SVG feTurbulence)
 * - Architectural flat-top honeycomb lattice with sunlit-clay accent cells
 * - Giant background "GrowB" typographic plane behind the founder portrait
 * - Passive scroll + subtle pointer parallax via CSS custom properties
 */
export function HeroStudioStage({ children, className }: HeroStudioStageProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const hexPatternId = `growb-hex-${rawId}`;
  const grainFilterId = `growb-grain-${rawId}`;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const coarse = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    let raf = 0;
    const state = { sy: 0, px: 0, py: 0, tpx: 0, tpy: 0 };

    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height)));
      state.sy = progress;
      state.px += (state.tpx - state.px) * 0.12;
      state.py += (state.tpy - state.py) * 0.12;

      section.style.setProperty("--hero-sy", state.sy.toFixed(4));
      section.style.setProperty("--hero-px", state.px.toFixed(3));
      section.style.setProperty("--hero-py", state.py.toFixed(3));

      if (Math.abs(state.tpx - state.px) > 0.004 || Math.abs(state.tpy - state.py) > 0.004) {
        raf = requestAnimationFrame(update);
      }
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (coarse || event.pointerType === "touch") return;
      const rect = section.getBoundingClientRect();
      state.tpx = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      state.tpy = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
      wake();
    };

    const onPointerLeave = () => {
      state.tpx = 0;
      state.tpy = 0;
      wake();
    };

    update();
    window.addEventListener("scroll", wake, { passive: true });
    section.addEventListener("pointermove", onPointerMove, { passive: true });
    section.addEventListener("pointerleave", onPointerLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", wake);
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={cn(
        "relative flex min-h-[calc(100svh_-_6.75rem)] items-center overflow-hidden bg-[#ebe9df]",
        className,
      )}
    >
      {/* Plane 1: Architectural flat-top honeycomb lattice */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 z-0 h-[calc(100%+4rem)] w-[calc(100%+4rem)] opacity-100"
        style={{
          transform:
            "translate3d(calc(var(--hero-px, 0) * -10px), calc(var(--hero-sy, 0) * 34px + var(--hero-py, 0) * -8px), 0)",
        }}
      >
        <defs>
          <pattern
            id={hexPatternId}
            width="108"
            height="62.35"
            patternUnits="userSpaceOnUse"
          >
            <polygon
              points="36,0 72,0 90,31.18 72,62.35 36,62.35 18,31.18"
              fill="none"
              stroke="rgb(12 9 13 / 0.055)"
              strokeWidth="1"
            />
            <polygon
              points="90,31.18 126,31.18 144,62.35 126,93.53 90,93.53 72,62.35"
              fill="none"
              stroke="rgb(12 9 13 / 0.055)"
              strokeWidth="1"
            />
            <polygon
              points="-18,31.18 18,31.18 36,62.35 18,93.53 -18,93.53 -36,62.35"
              fill="none"
              stroke="rgb(12 9 13 / 0.055)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${hexPatternId})`} />
        {/* Architectural filled sunlit-clay & autumn-leaf honeycomb cells */}
        <g opacity="0.22">
          <polygon
            points="144,62.35 180,62.35 198,93.53 180,124.7 144,124.7 126,93.53"
            fill="#efc07b"
          />
          <polygon
            points="198,93.53 234,93.53 252,124.7 234,155.88 198,155.88 180,124.7"
            fill="#e67333"
            opacity="0.35"
          />
          <polygon
            points="900,124.7 936,124.7 954,155.88 936,187.06 900,187.06 882,155.88"
            fill="#efc07b"
          />
          <polygon
            points="954,155.88 990,155.88 1008,187.06 990,218.23 954,218.23 936,187.06"
            fill="#efc07b"
            opacity="0.6"
          />
          <polygon
            points="1170,62.35 1206,62.35 1224,93.53 1206,124.7 1170,124.7 1152,93.53"
            fill="#e67333"
            opacity="0.28"
          />
        </g>
      </svg>

      {/* Plane 2: Subtle giant editorial "GrowB" backdrop wordmark behind the portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 z-0 hidden -translate-y-1/2 justify-center overflow-hidden select-none lg:flex"
        style={{
          transform:
            "translate3d(calc(var(--hero-px, 0) * -16px), calc(var(--hero-sy, 0) * 58px + var(--hero-py, 0) * -10px), 0)",
        }}
      >
        <span className="font-heading text-[clamp(12rem,22vw,24rem)] leading-none font-bold tracking-[-0.06em] text-onyx/[0.04]">
          GrowB
        </span>
      </div>

      {/* Plane 3: Subtle warm tuff paper grain texture */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-[0.045] mix-blend-multiply"
      >
        <filter id={grainFilterId}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves="2"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${grainFilterId})`} />
      </svg>

      {children}
    </section>
  );
}
