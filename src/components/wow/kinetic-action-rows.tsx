"use client";

import Link from "next/link";
import { useState, type PointerEvent } from "react";
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export type KineticActionItem = {
  readonly label: string;
  readonly marqueeLabel: string;
  readonly href: string;
  readonly external?: boolean;
};

type KineticActionRowsProps = {
  items: readonly KineticActionItem[];
  className?: string;
};

type HoverEdge = "top" | "bottom";

/**
 * Direction-aware kinetic ribbon rows for Band 6 ("Nasıl ilerleyelim?").
 * Hovering from top or bottom snaps a sunlit-clay (#EFC07B) marquee band
 * into the row in deep onyx ink (#0C090D) while preserving real <Link>/<a href>.
 */
export function KineticActionRows({ items, className }: KineticActionRowsProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [edges, setEdges] = useState<Record<number, HoverEdge>>({});

  function detectEdge(event: PointerEvent<HTMLElement>): HoverEdge {
    const rect = event.currentTarget.getBoundingClientRect();
    const y = event.clientY - rect.top;
    return y < rect.height / 2 ? "top" : "bottom";
  }

  function handleEnter(index: number, event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch") return;
    const edge = detectEdge(event);
    setEdges((prev) => ({ ...prev, [index]: edge }));
    setActiveIndex(index);
  }

  function handleLeave(index: number, event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch") return;
    const edge = detectEdge(event);
    setEdges((prev) => ({ ...prev, [index]: edge }));
    setActiveIndex((prev) => (prev === index ? null : prev));
  }

  return (
    <div
      className={cn(
        "flex flex-col divide-y divide-border border-y border-border",
        className,
      )}
    >
      {items.map((item, index) => {
        const isActive = activeIndex === index;
        const edge = edges[index] ?? "top";
        const Icon = item.external ? ArrowUpRightIcon : ArrowRightIcon;

        const rowInner = (
          <>
            <span className="relative z-10 flex items-center gap-4">
              <span className="font-heading text-xs font-bold tracking-wider text-muted-foreground tabular-nums transition-colors group-hover:text-onyx/70">
                0{index + 1}
              </span>
              <span className="font-heading text-xl font-medium text-foreground transition-colors sm:text-3xl">
                {item.label}
              </span>
            </span>
            <Icon
              className="relative z-10 size-6 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-onyx"
              aria-hidden="true"
            />

            {/* Direction-aware sunlit-clay kinetic marquee ribbon (desktop hover/focus) */}
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-0 z-20 hidden items-center overflow-hidden bg-clay text-onyx transition-[clip-path] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:hidden md:flex",
              )}
              style={{
                clipPath: isActive
                  ? "inset(0% 0% 0% 0%)"
                  : edge === "top"
                    ? "inset(0% 0% 100% 0%)"
                    : "inset(100% 0% 0% 0%)",
              }}
            >
              <span className="wow-ribbon-track flex w-max items-center gap-8 font-heading text-xl font-bold tracking-[-0.02em] text-onyx uppercase sm:text-2xl">
                {[0, 1, 2, 3].map((copy) => (
                  <span key={copy} className="flex shrink-0 items-center gap-8">
                    <span>{item.marqueeLabel}</span>
                    <svg
                      viewBox="0 0 12 12"
                      className="size-3 shrink-0 text-leaf"
                    >
                      <polygon
                        points="6,0.5 11,3.25 11,8.75 6,11.5 1,8.75 1,3.25"
                        fill="currentColor"
                      />
                    </svg>
                  </span>
                ))}
              </span>
            </span>
          </>
        );

        const sharedClasses =
          "mobile-smooth-transition group relative flex items-center justify-between gap-4 overflow-hidden px-2 py-6 transition-colors hover:text-leaf focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:px-4 max-md:transition-[transform,color] max-md:duration-300 max-md:ease-out max-md:active:translate-x-1";

        if (item.external) {
          return (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              onPointerEnter={(e) => handleEnter(index, e)}
              onPointerLeave={(e) => handleLeave(index, e)}
              onFocus={() => setActiveIndex(index)}
              onBlur={() => setActiveIndex((prev) => (prev === index ? null : prev))}
              className={sharedClasses}
            >
              {rowInner}
            </a>
          );
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            onPointerEnter={(e) => handleEnter(index, e)}
            onPointerLeave={(e) => handleLeave(index, e)}
            onFocus={() => setActiveIndex(index)}
            onBlur={() => setActiveIndex((prev) => (prev === index ? null : prev))}
            className={sharedClasses}
          >
            {rowInner}
          </Link>
        );
      })}
    </div>
  );
}
