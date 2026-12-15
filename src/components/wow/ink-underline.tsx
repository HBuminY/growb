"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type InkUnderlineProps = {
  children: ReactNode;
  tone?: "clay" | "leaf";
  className?: string;
};

/**
 * Editorial SVG ink underline that draws in cleanly when entering the viewport.
 * Renders as a static sunlit-clay/autumn-leaf brush stroke when reduced motion is preferred.
 */
export function InkUnderline({
  children,
  tone = "clay",
  className,
}: InkUnderlineProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDrawn(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      className={cn("relative inline-block whitespace-nowrap", className)}
    >
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 200 12"
        preserveAspectRatio="none"
        className={cn(
          "pointer-events-none absolute -bottom-[0.14em] left-0 h-[0.26em] w-full overflow-visible",
          tone === "clay" ? "text-clay" : "text-leaf",
        )}
      >
        <path
          d="M2 8.5C44 4.2 138 3.6 198 7.8"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          pathLength={100}
          className="transition-[stroke-dashoffset] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{
            strokeDasharray: 100,
            strokeDashoffset: drawn ? 0 : 100,
          }}
        />
      </svg>
    </span>
  );
}
