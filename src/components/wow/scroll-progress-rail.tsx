"use client";

import { useEffect, useRef } from "react";

/**
 * Razor-thin 2.5px reading-progress rail pinned to the bottom edge of the sticky header.
 * Uses native CSS scroll-driven animation where supported, with a passive rAF fallback.
 */
export function ScrollProgressRail() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      bar.style.transform = "scaleX(0)";
      return;
    }

    // If CSS scroll-driven animations are supported, let the compositor handle it.
    if (typeof CSS !== "undefined" && CSS.supports("animation-timeline", "scroll()")) {
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      bar.style.transform = `scaleX(${progress.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] overflow-hidden bg-transparent"
    >
      <div
        ref={barRef}
        className="wow-scroll-progress h-full w-full origin-left bg-[linear-gradient(90deg,var(--sunlit-clay)_0%,var(--autumn-leaf)_100%)]"
      />
    </div>
  );
}
