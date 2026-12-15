"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowUpRightIcon } from "lucide-react";

type ClientReference = {
  readonly name: string;
  readonly city: string;
  readonly url: string;
  readonly logo: string;
};

type VelocityMarqueeProps = {
  items: readonly ClientReference[];
};

function HexDot() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      className="size-2.5 shrink-0 text-clay"
    >
      <polygon points="6,0.5 11,3.25 11,8.75 6,11.5 1,8.75 1,3.25" fill="currentColor" />
    </svg>
  );
}

/**
 * Scroll-velocity-reactive dual counter-rotating client marquee.
 * Accelerates smoothly with vertical scroll velocity and settles back to a calm cruise.
 * Pauses on hover/focus; falls back to calm static layout under prefers-reduced-motion.
 */
export function VelocityMarquee({ items }: VelocityMarqueeProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackARef = useRef<HTMLDivElement | null>(null);
  const trackBRef = useRef<HTMLDivElement | null>(null);

  const rowBItems = [...items.slice(3), ...items.slice(0, 3)];

  useEffect(() => {
    const container = containerRef.current;
    const trackA = trackARef.current;
    const trackB = trackBRef.current;
    if (!container || !trackA || !trackB) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let raf = 0;
    let last = performance.now();
    let offsetA = 0;
    let offsetB = 0;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let pausedA = false;
    let pausedB = false;
    let visible = true;

    const baseSpeedA = 34; // px/s
    const baseSpeedB = 30; // px/s

    const step = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      // Decay scroll velocity smoothly
      scrollVelocity *= Math.exp(-dt * 5.5);
      const boost = Math.min(260, Math.abs(scrollVelocity) * 0.14);

      const halfA = trackA.scrollWidth / 2;
      const halfB = trackB.scrollWidth / 2;

      if (!pausedA && halfA > 0) {
        offsetA -= (baseSpeedA + boost) * dt;
        if (offsetA <= -halfA) offsetA += halfA;
        trackA.style.transform = `translate3d(${offsetA.toFixed(2)}px, 0, 0)`;
      }

      if (!pausedB && halfB > 0) {
        offsetB += (baseSpeedB + boost) * dt;
        if (offsetB >= 0) offsetB -= halfB;
        trackB.style.transform = `translate3d(${offsetB.toFixed(2)}px, 0, 0)`;
      }

      if (visible) {
        raf = requestAnimationFrame(step);
      }
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      scrollVelocity = scrollVelocity * 0.65 + delta * 18;
    };

    const io = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    });
    io.observe(container);

    const onEnterA = () => {
      pausedA = true;
    };
    const onLeaveA = () => {
      pausedA = false;
    };
    const onEnterB = () => {
      pausedB = true;
    };
    const onLeaveB = () => {
      pausedB = false;
    };

    trackA.addEventListener("pointerenter", onEnterA);
    trackA.addEventListener("pointerleave", onLeaveA);
    trackA.addEventListener("focusin", onEnterA);
    trackA.addEventListener("focusout", onLeaveA);
    trackB.addEventListener("pointerenter", onEnterB);
    trackB.addEventListener("pointerleave", onLeaveB);
    trackB.addEventListener("focusin", onEnterB);
    trackB.addEventListener("focusout", onLeaveB);
    window.addEventListener("scroll", onScroll, { passive: true });

    // Initialize row B at -half width so scrolling right is seamless
    const initHalfB = trackB.scrollWidth / 2;
    if (initHalfB > 0) {
      offsetB = -initHalfB;
      trackB.style.transform = `translate3d(${offsetB.toFixed(2)}px, 0, 0)`;
    }

    raf = requestAnimationFrame(step);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      trackA.removeEventListener("pointerenter", onEnterA);
      trackA.removeEventListener("pointerleave", onLeaveA);
      trackA.removeEventListener("focusin", onEnterA);
      trackA.removeEventListener("focusout", onLeaveA);
      trackB.removeEventListener("pointerenter", onEnterB);
      trackB.removeEventListener("pointerleave", onLeaveB);
      trackB.removeEventListener("focusin", onEnterB);
      trackB.removeEventListener("focusout", onLeaveB);
    };
  }, []);

  const rows = [
    { id: "row-1", ref: trackARef, list: items },
    { id: "row-2", ref: trackBRef, list: rowBItems },
  ] as const;

  return (
    <div
      ref={containerRef}
      className="relative mt-10 hidden flex-col gap-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] md:flex"
    >
      {rows.map((row) => (
        <div
          key={row.id}
          ref={row.ref}
          className="flex w-max items-center gap-4 px-2.5 py-1.5 will-change-transform"
        >
          {[0, 1].map((dupIndex) => (
            <div
              key={`${row.id}-${dupIndex}`}
              aria-hidden={dupIndex === 1 || undefined}
              className="flex shrink-0 items-center gap-4"
            >
              {row.list.map((ref) => (
                <div key={`${row.id}-${dupIndex}-${ref.name}`} className="flex items-center gap-4">
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={dupIndex === 1 ? -1 : undefined}
                    className="group flex shrink-0 items-center gap-4 rounded-[6px] border border-border border-t-2 border-t-clay/80 bg-background px-5 py-4 transition-[transform,box-shadow,border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-leaf hover:border-t-leaf hover:shadow-[4px_4px_0_0_var(--autumn-leaf)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                  >
                    <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded-[4px] border border-border/60 bg-background p-1.5">
                      <Image
                        src={ref.logo}
                        alt={dupIndex === 1 ? "" : ref.name}
                        width={120}
                        height={56}
                        className="max-h-11 w-auto max-w-full object-contain"
                      />
                    </div>
                    <div className="flex flex-col gap-0.5 pr-2">
                      <span className="whitespace-nowrap font-heading text-sm font-semibold text-foreground transition-colors group-hover:text-leaf sm:text-[0.9375rem]">
                        {ref.name}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {ref.city}
                      </span>
                    </div>
                    <ArrowUpRightIcon
                      className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-leaf"
                      aria-hidden="true"
                    />
                  </a>
                  <HexDot />
                </div>
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
