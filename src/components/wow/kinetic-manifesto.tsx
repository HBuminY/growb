"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

type KineticManifestoProps = {
  lead: string;
  accent: string;
  className?: string;
};

/**
 * Scroll-scrubbed word-by-word kinetic manifesto inside the deep onyx band.
 * Keeps the complete Turkish text in server-rendered HTML for SEO/GEO.
 * Under prefers-reduced-motion: reduce, all words stay at full opacity.
 */
export function KineticManifesto({
  lead,
  accent,
  className,
}: KineticManifestoProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const barRef = useRef<HTMLSpanElement | null>(null);

  const leadWords = lead.trim().split(/\s+/);
  const accentWords = accent.trim().split(/\s+/);
  const totalWords = leadWords.length + accentWords.length;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      wordRefs.current.forEach((node) => {
        if (!node) return;
        node.style.opacity = "1";
        node.style.transform = "none";
      });
      if (barRef.current) barRef.current.style.transform = "scaleX(1)";
      return;
    }

    let raf = 0;

    const paint = () => {
      raf = 0;
      const rect = root.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      // Start revealing when top enters 88% of viewport; finish by 32% of viewport
      const startY = vh * 0.88;
      const endY = vh * 0.3;
      const progress = Math.max(
        0,
        Math.min(1, (startY - rect.top) / Math.max(1, startY - endY)),
      );

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      const span = 1 / Math.max(1, totalWords);
      for (let i = 0; i < totalWords; i++) {
        const node = wordRefs.current[i];
        if (!node) continue;
        const wordStart = i * span * 0.78;
        const wordProgress = Math.max(
          0,
          Math.min(1, (progress - wordStart) / (span * 2.2)),
        );
        const opacity = 0.24 + wordProgress * 0.76;
        const lift = (1 - wordProgress) * 5;
        node.style.opacity = opacity.toFixed(3);
        node.style.transform = `translate3d(0, ${lift.toFixed(2)}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [totalWords]);

  return (
    <div ref={rootRef} className={cn("flex flex-col gap-5", className)}>
      <p className="max-w-5xl font-heading text-3xl leading-[1.06] font-bold tracking-[-0.03em] text-balance uppercase sm:text-5xl lg:text-[3.5rem]">
        {leadWords.map((word, idx) => (
          <span
            key={`lead-${idx}`}
            ref={(el) => {
              wordRefs.current[idx] = el;
            }}
            className="mr-[0.26em] inline-block will-change-[transform,opacity]"
          >
            {word}
          </span>
        ))}
        <span className="text-clay">
          {accentWords.map((word, idx) => {
            const globalIndex = leadWords.length + idx;
            return (
              <span
                key={`accent-${idx}`}
                ref={(el) => {
                  wordRefs.current[globalIndex] = el;
                }}
                className="mr-[0.26em] inline-block will-change-[transform,opacity] last:mr-0"
              >
                {word}
              </span>
            );
          })}
        </span>
      </p>

      {/* Editorial hairline progress bar synced to manifesto scroll scrub */}
      <div
        aria-hidden="true"
        className="h-[2px] w-32 overflow-hidden rounded-full bg-white/15"
      >
        <span
          ref={barRef}
          className="block h-full w-full origin-left bg-clay"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </div>
  );
}
