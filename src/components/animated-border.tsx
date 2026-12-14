import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/utils";

export type AnimatedBorderProps = {
  children: ReactNode;
  /** First rotating beam color (any valid CSS color or variable). */
  colorA?: string;
  /** Second rotating beam color (any valid CSS color or variable). */
  colorB?: string;
  /** Crisp border thickness in pixels. */
  borderWidth?: number;
  /** Backdrop glow blur radius in pixels. */
  blur?: number;
  /** Opacity of the blurred backdrop glow (0 to 1). */
  glowOpacity?: number;
  /** Rotation duration in seconds. */
  duration?: number;
  /** Border radius of the wrapper (CSS length, e.g. "8px", "9999px"). */
  radius?: string;
  /** Pause the rotation on hover or focus-within. */
  pauseOnHover?: boolean;
  /** Classes applied to the outer wrapper. */
  className?: string;
  /** Classes applied to the inner content wrapper. */
  innerClassName?: string;
};

type AnimatedBorderStyle = CSSProperties & {
  "--ab-color-a"?: string;
  "--ab-color-b"?: string;
  "--ab-duration"?: string;
};

/**
 * Wraps any element with a two-color rotating loading-style border
 * and a synchronized blurred halo that bleeds into the backdrop.
 */
export function AnimatedBorder({
  children,
  colorA = "var(--sunlit-clay)",
  colorB = "var(--autumn-leaf)",
  borderWidth = 3,
  blur = 18,
  glowOpacity = 0.85,
  duration = 3,
  radius = "8px",
  pauseOnHover = false,
  className,
  innerClassName,
}: AnimatedBorderProps) {
  const beamStyle: AnimatedBorderStyle = {
    "--ab-color-a": colorA,
    "--ab-color-b": colorB,
    "--ab-duration": `${duration}s`,
  };

  return (
    <div
      style={{ borderRadius: radius, ...beamStyle }}
      className={cn(
        "relative isolate inline-flex",
        pauseOnHover && "animated-border-pause",
        className,
      )}
    >
      {/* Blurred backdrop glow layer (expands slightly outward so the blur visibly bleeds into the backdrop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 -z-10 rounded-[inherit]"
        style={{
          filter: `blur(${blur}px)`,
          opacity: glowOpacity,
        }}
      >
        <div className="relative h-full w-full overflow-hidden rounded-[inherit]">
          <div className="animated-border-beam" />
        </div>
      </div>

      {/* Crisp animated border track */}
      <div
        className="relative flex h-full w-full overflow-hidden rounded-[inherit] bg-onyx/25"
        style={{ padding: `${borderWidth}px` }}
      >
        <div aria-hidden="true" className="animated-border-beam pointer-events-none" />

        {/* Wrapped content */}
        <div
          style={{
            borderRadius: `calc(${radius} - ${borderWidth}px)`,
          }}
          className={cn("relative z-10 h-full w-full", innerClassName)}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
