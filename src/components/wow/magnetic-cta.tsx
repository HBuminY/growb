"use client";

import { useEffect, useRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type MagneticCtaProps = {
  children: ReactNode;
  padding?: number;
  strength?: number;
  maxOffset?: number;
  className?: string;
};

/**
 * Spring-damped magnetic wrapper for primary and WhatsApp CTAs.
 * Mouse-only; automatically disabled on touch pointers and prefers-reduced-motion.
 */
export function MagneticCta({
  children,
  padding = 42,
  strength = 4.5,
  maxOffset = 7,
  className,
}: MagneticCtaProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const inner = innerRef.current;
    if (!wrapper || !inner) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    if (reduced || coarse) return;

    const state = { x: 0, y: 0, vx: 0, vy: 0 };
    const target = { x: 0, y: 0 };
    const stiffness = 190;
    const damping = 18;
    let raf = 0;
    let last = 0;

    const step = (now: number) => {
      raf = 0;
      const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
      last = now;

      const fx = stiffness * (target.x - state.x) - damping * state.vx;
      const fy = stiffness * (target.y - state.y) - damping * state.vy;
      state.vx += fx * dt;
      state.vy += fy * dt;
      state.x += state.vx * dt;
      state.y += state.vy * dt;

      const settled =
        Math.abs(target.x - state.x) < 0.04 &&
        Math.abs(target.y - state.y) < 0.04 &&
        Math.abs(state.vx) < 0.08 &&
        Math.abs(state.vy) < 0.08;

      if (settled) {
        state.x = target.x;
        state.y = target.y;
        state.vx = 0;
        state.vy = 0;
      }

      inner.style.transform =
        state.x === 0 && state.y === 0
          ? ""
          : `translate3d(${state.x.toFixed(2)}px, ${state.y.toFixed(2)}px, 0)`;

      if (!settled) {
        raf = requestAnimationFrame(step);
      } else {
        last = 0;
      }
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(step);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = wrapper.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const outside = Math.hypot(
        Math.max(0, Math.abs(dx) - rect.width / 2),
        Math.max(0, Math.abs(dy) - rect.height / 2),
      );

      if (outside > padding) {
        if (target.x !== 0 || target.y !== 0) {
          target.x = 0;
          target.y = 0;
          wake();
        }
        return;
      }

      const falloff = padding > 0 ? 1 - Math.min(1, outside / padding) : 1;
      let tx = (dx / strength) * falloff;
      let ty = (dy / strength) * falloff;
      const len = Math.hypot(tx, ty);
      if (len > maxOffset) {
        tx = (tx / len) * maxOffset;
        ty = (ty / len) * maxOffset;
      }

      target.x = tx;
      target.y = ty;
      wake();
    };

    const onReset = () => {
      target.x = 0;
      target.y = 0;
      wake();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onReset);
    window.addEventListener("blur", onReset);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onReset);
      window.removeEventListener("blur", onReset);
    };
  }, [padding, strength, maxOffset]);

  return (
    <div ref={wrapperRef} className={cn("inline-flex", className)}>
      <div ref={innerRef} className="inline-flex">
        {children}
      </div>
    </div>
  );
}
