"use client";

import { useEffect, useRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type TactileTiltCardProps = {
  children: ReactNode;
  maxTilt?: number;
  className?: string;
};

/**
 * Tactile 3D perspective card with spring-damped pointer tilt and a hard editorial
 * offset shadow in autumn leaf (#E67333) that shifts opposite to the card angle.
 * No generic neon glow or conic border beam.
 */
export function TactileTiltCard({
  children,
  maxTilt = 8.5,
  className,
}: TactileTiltCardProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const body = bodyRef.current;
    const shadow = shadowRef.current;
    if (!frame || !body || !shadow) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    if (reduced || coarse) return;

    const state = { rx: 0, ry: 0, vrx: 0, vry: 0, lift: 0, vlift: 0 };
    const target = { rx: 0, ry: 0, lift: 0 };
    const stiffness = 175;
    const damping = 18;
    let raf = 0;
    let last = 0;

    const tick = (now: number) => {
      raf = 0;
      const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
      last = now;

      const stepAxis = (
        key: "rx" | "ry" | "lift",
        vKey: "vrx" | "vry" | "vlift",
      ) => {
        const force = stiffness * (target[key] - state[key]) - damping * state[vKey];
        state[vKey] += force * dt;
        state[key] += state[vKey] * dt;
      };

      stepAxis("rx", "vrx");
      stepAxis("ry", "vry");
      stepAxis("lift", "vlift");

      const settled =
        Math.abs(target.rx - state.rx) < 0.02 &&
        Math.abs(target.ry - state.ry) < 0.02 &&
        Math.abs(target.lift - state.lift) < 0.005 &&
        Math.abs(state.vrx) < 0.05 &&
        Math.abs(state.vry) < 0.05;

      if (settled) {
        state.rx = target.rx;
        state.ry = target.ry;
        state.lift = target.lift;
        state.vrx = 0;
        state.vry = 0;
        state.vlift = 0;
      }

      const scale = 1 + state.lift * 0.022;
      body.style.transform = `rotateX(${state.rx.toFixed(2)}deg) rotateY(${state.ry.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      body.style.setProperty("--tilt-px", (state.ry / Math.max(1, maxTilt)).toFixed(3));
      body.style.setProperty("--tilt-py", (-state.rx / Math.max(1, maxTilt)).toFixed(3));

      const sx = 6 - (state.ry / Math.max(1, maxTilt)) * 7;
      const sy = 6 + (state.rx / Math.max(1, maxTilt)) * 7 + state.lift * 3;
      shadow.style.transform = `translate3d(${sx.toFixed(2)}px, ${sy.toFixed(2)}px, 0)`;

      if (!settled) {
        raf = requestAnimationFrame(tick);
      } else {
        last = 0;
      }
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = frame.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));
      target.rx = -ny * maxTilt;
      target.ry = nx * maxTilt;
      target.lift = 1;
      wake();
    };

    const onLeave = () => {
      target.rx = 0;
      target.ry = 0;
      target.lift = 0;
      wake();
    };

    frame.addEventListener("pointermove", onMove, { passive: true });
    frame.addEventListener("pointerleave", onLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      frame.removeEventListener("pointermove", onMove);
      frame.removeEventListener("pointerleave", onLeave);
    };
  }, [maxTilt]);

  return (
    <div
      ref={frameRef}
      className={cn("relative [perspective:950px]", className)}
    >
      {/* Hard editorial offset stamp shadow in autumn leaf */}
      <div
        ref={shadowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[8px] border border-onyx/20 bg-leaf"
        style={{ transform: "translate3d(6px, 6px, 0)" }}
      />
      <div
        ref={bodyRef}
        className="relative rounded-[8px] border-2 border-clay bg-onyx [transform-style:preserve-3d]"
      >
        {children}
      </div>
    </div>
  );
}
