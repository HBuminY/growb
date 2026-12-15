"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

type MetricCounterProps = {
  prefix?: string;
  value: number;
  decimals?: number;
  suffix?: string;
  fallbackText: string;
  className?: string;
};

/**
 * Mechanical tabular counter that renders the real metric text in SSR HTML
 * and smoothly rolls up on first viewport entry. Instant under prefers-reduced-motion.
 */
export function MetricCounter({
  prefix = "",
  value,
  decimals = 0,
  suffix = "",
  fallbackText,
  className,
}: MetricCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.textContent = fallbackText;
      return;
    }

    let raf = 0;
    let started = false;

    const format = (num: number) => {
      const formatted =
        decimals > 0 ? num.toFixed(decimals) : Math.round(num).toString();
      return `${prefix}${formatted}${suffix}`;
    };

    const run = () => {
      const duration = 900;
      const startTime = performance.now();
      const from = 0;

      const step = (now: number) => {
        const t = Math.min(1, (now - startTime) / duration);
        // Expo-out editorial easing
        const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        const current = from + (value - from) * eased;
        node.textContent = t >= 1 ? fallbackText : format(current);
        if (t < 1) {
          raf = requestAnimationFrame(step);
        }
      };

      raf = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!started && entries.some((entry) => entry.isIntersecting)) {
          started = true;
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(node);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [prefix, value, decimals, suffix, fallbackText]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {fallbackText}
    </span>
  );
}
