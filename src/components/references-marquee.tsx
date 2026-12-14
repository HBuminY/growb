"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRightIcon } from "lucide-react";

export type ClientReference = {
  readonly name: string;
  readonly city: string;
  readonly url: string;
  readonly logo: string;
};

type MobileReferencesMarqueeProps = {
  items: readonly ClientReference[];
};

const AUTO_SCROLL_PX_PER_SEC = 22;
const DRAG_THRESHOLD_PX = 6;
const RESUME_DELAY_MS = 1200;

export function MobileReferencesMarquee({
  items,
}: MobileReferencesMarqueeProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const isInteractingRef = useRef(false);
  const resumeTimerRef = useRef<number | null>(null);
  const mouseDragRef = useRef<{
    active: boolean;
    startX: number;
    startScrollLeft: number;
    moved: boolean;
  }>({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    // Start at the second half so users can immediately drag left or right seamlessly
    const initTimer = window.requestAnimationFrame(() => {
      const half = el.scrollWidth / 2;
      if (half > 0 && el.scrollLeft === 0) {
        el.scrollLeft = half;
      }
    });

    let frameId = 0;
    let lastTime = performance.now();
    let carry = 0;

    function tick(now: number) {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (el && !isInteractingRef.current) {
        const half = el.scrollWidth / 2;
        if (half > 0) {
          carry += AUTO_SCROLL_PX_PER_SEC * dt;
          const step = Math.floor(carry);
          if (step >= 1) {
            carry -= step;
            el.scrollLeft += step;
          }
          if (el.scrollLeft >= half) {
            el.scrollLeft -= half;
          } else if (el.scrollLeft <= 0) {
            el.scrollLeft += half;
          }
        }
      }

      frameId = window.requestAnimationFrame(tick);
    }

    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(initTimer);
      window.cancelAnimationFrame(frameId);
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  function pauseAutoScroll() {
    isInteractingRef.current = true;
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  }

  function scheduleResume() {
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      isInteractingRef.current = false;
      resumeTimerRef.current = null;
    }, RESUME_DELAY_MS);
  }

  function handleScroll() {
    const el = scrollerRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    if (half <= 0) return;

    if (el.scrollLeft >= half * 1.5) {
      el.scrollLeft -= half;
    } else if (el.scrollLeft <= 2) {
      el.scrollLeft += half;
    }
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const el = scrollerRef.current;
    if (!el) return;

    pauseAutoScroll();
    mouseDragRef.current = {
      active: true,
      startX: event.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
    el.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!mouseDragRef.current.active) return;
    const el = scrollerRef.current;
    if (!el) return;

    const dx = event.clientX - mouseDragRef.current.startX;
    if (Math.abs(dx) > DRAG_THRESHOLD_PX) {
      mouseDragRef.current.moved = true;
    }
    el.scrollLeft = mouseDragRef.current.startScrollLeft - dx;
  }

  function handlePointerEnd(event: React.PointerEvent<HTMLDivElement>) {
    if (!mouseDragRef.current.active) return;
    const el = scrollerRef.current;
    mouseDragRef.current.active = false;
    setIsDragging(false);
    if (el && el.hasPointerCapture(event.pointerId)) {
      el.releasePointerCapture(event.pointerId);
    }
    scheduleResume();
  }

  function handleClickCapture(event: React.MouseEvent<HTMLDivElement>) {
    if (mouseDragRef.current.moved) {
      event.preventDefault();
      event.stopPropagation();
      mouseDragRef.current.moved = false;
    }
  }

  return (
    <div
      ref={scrollerRef}
      onScroll={handleScroll}
      onTouchStart={pauseAutoScroll}
      onTouchEnd={scheduleResume}
      onTouchCancel={scheduleResume}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onClickCapture={handleClickCapture}
      className={`md:hidden relative mt-10 overflow-x-auto select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
        isDragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      <div className="flex w-max items-stretch gap-5 px-4">
        {[0, 1].map((dupIndex) => (
          <div
            key={`mobile-ref-${dupIndex}`}
            aria-hidden={dupIndex === 1 || undefined}
            className="flex shrink-0 items-stretch gap-5"
          >
            {items.map((ref) => (
              <a
                key={`mobile-ref-${dupIndex}-${ref.name}`}
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                draggable={false}
                tabIndex={dupIndex === 1 ? -1 : undefined}
                className="group relative flex aspect-square w-[58vw] max-w-[15rem] shrink-0 flex-col items-center justify-between gap-3 rounded-[6px] border border-border border-t-2 border-t-clay/70 bg-background p-5 text-center transition-colors hover:border-leaf hover:border-t-leaf focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <div className="flex w-full flex-1 items-center justify-center rounded-[4px] border border-border/60 bg-background p-3">
                  <Image
                    src={ref.logo}
                    alt={dupIndex === 1 ? "" : ref.name}
                    width={160}
                    height={80}
                    draggable={false}
                    className="max-h-20 w-auto max-w-full object-contain"
                  />
                </div>
                <div className="flex flex-col items-center gap-1">
                  <span className="font-heading text-base leading-snug font-semibold text-foreground transition-colors group-hover:text-leaf">
                    {ref.name}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {ref.city}
                  </span>
                </div>
                <ArrowUpRightIcon
                  className="absolute top-3.5 right-3.5 size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-leaf"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
