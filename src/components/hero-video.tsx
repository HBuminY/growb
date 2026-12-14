"use client";

import Image, { type StaticImageData } from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import {
  Maximize2Icon,
  PauseIcon,
  PlayIcon,
  RotateCcwIcon,
  Volume2Icon,
  VolumeXIcon,
  XIcon,
} from "lucide-react";

import videoThumbnail from "@/assets/video_thumbnail.png";
import { AnimatedBorder } from "@/components/animated-border";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type HeroVideoTriggerProps = {
  mp4Src: string;
  posterSrc: string;
  thumbnailSrc?: StaticImageData | string;
  label: string;
  buttonLabel?: string;
  fullWidth?: boolean;
  className?: string;
};

const subscribeNoop = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function HeroVideoTrigger({
  mp4Src,
  posterSrc,
  thumbnailSrc = videoThumbnail,
  label,
  buttonLabel = "Tıkla ve Etkimizi Gör",
  fullWidth = false,
  className,
}: HeroVideoTriggerProps) {
  const isClient = useSyncExternalStore(
    subscribeNoop,
    getClientSnapshot,
    getServerSnapshot,
  );
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);

  const handleClose = useCallback(() => {
    const video = videoRef.current;
    if (video) {
      video.pause();
    }
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    setIsOpen(false);
    setIsPlaying(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        handleClose();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, handleClose]);

  function handleOpen() {
    setIsOpen(true);
    setHasEnded(false);

    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    video.muted = false;
    setIsMuted(false);
    video
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        // Fallback if a strict browser policy blocks unmuted playback
        video.muted = true;
        setIsMuted(true);
        video.play().catch(() => {});
      });
  }

  function handleReplay() {
    const video = videoRef.current;
    if (!video) return;
    setHasEnded(false);
    video.currentTime = 0;
    video.muted = false;
    setIsMuted(false);
    video.play().catch(() => {});
  }

  function handleToggleAudio() {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  }

  function handleTogglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setHasEnded(false);
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }

  function handleNativeFullscreen() {
    const video = videoRef.current;
    if (!video) return;

    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
      return;
    }

    if (video.requestFullscreen) {
      video.requestFullscreen().catch(() => {});
    }
  }

  return (
    <>
      <div className={cn("flex flex-col items-start", fullWidth && "w-full", className)}>
        <AnimatedBorder
          borderWidth={3}
          blur={18}
          glowOpacity={0.85}
          duration={3}
          radius="8px"
          className={cn(
            "transition-transform duration-200 hover:-translate-y-0.5",
            fullWidth && "w-full",
          )}
        >
          <button
            type="button"
            onClick={handleOpen}
            aria-label={label}
            className={cn(
              "group relative flex cursor-pointer flex-col overflow-hidden rounded-[6px] bg-onyx text-left shadow-xl transition-shadow duration-200 hover:shadow-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring [container-type:inline-size]",
              fullWidth
                ? "w-full p-[clamp(0.875rem,4cqw,1.35rem)]"
                : "w-[clamp(14.5rem,20vw,19.5rem)] p-[clamp(0.875rem,5cqw,1.25rem)]",
            )}
          >
            {/* Subtle screen glow */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(239,192,123,0.18),transparent_68%)] transition-opacity duration-200 group-hover:opacity-100"
            />

            {/* Video viewport area with thumbnail, gray overlay, and centered play icon */}
            <span className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[5px] border border-white/10 bg-ink-soft/90">
              <Image
                src={thumbnailSrc}
                alt=""
                aria-hidden="true"
                fill
                sizes={fullWidth ? "95vw" : "(min-width: 1024px) 22vw, 90vw"}
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-neutral-700/55 transition-colors duration-200 group-hover:bg-neutral-700/40"
              />
              <span className="relative z-10 inline-flex size-[clamp(3rem,18cqw,4.5rem)] items-center justify-center rounded-full border border-clay/75 bg-onyx/65 text-clay shadow-md backdrop-blur-xs transition-all duration-200 group-hover:scale-110 group-hover:bg-clay group-hover:text-onyx">
                <PlayIcon
                  className="size-[clamp(1.25rem,7cqw,1.9rem)] translate-x-[1.5px] fill-current"
                  aria-hidden="true"
                />
              </span>
            </span>

            {/* Minimal video player scrub bar */}
            <span
              aria-hidden="true"
              className="relative mt-[clamp(0.65rem,3.5cqw,1rem)] flex w-full items-center gap-[clamp(0.4rem,2.5cqw,0.65rem)]"
            >
              <Volume2Icon className="size-[clamp(0.85rem,4cqw,1.1rem)] shrink-0 text-paper/45" />
              <span className="h-[clamp(0.25rem,1.2cqw,0.35rem)] flex-1 overflow-hidden rounded-full bg-white/15">
                <span className="block h-full w-1/3 rounded-full bg-clay transition-all duration-300 group-hover:w-1/2" />
              </span>
              <Maximize2Icon className="size-[clamp(0.75rem,3.5cqw,1rem)] shrink-0 text-paper/45" />
            </span>

            {/* Bottom-center label (inverse viewport scaling: grows as screen narrows) */}
            <span className="relative mt-[clamp(0.75rem,4cqw,1.15rem)] block w-full px-1 text-center font-heading text-[clamp(1.65rem,calc(2.65rem-1.1vw),2.4rem)] leading-tight font-bold tracking-[-0.02em] text-balance text-white transition-[transform,text-shadow] duration-150 ease-out [text-shadow:3px_3px_0_#b8862b] group-hover:translate-x-[3px] group-hover:translate-y-[3px] group-hover:[text-shadow:0_0_0_#b8862b]">
              {buttonLabel}
            </span>
          </button>
        </AnimatedBorder>
      </div>

      {/* Full-screen theater video overlay portaled to body so it always stacks above the sticky header */}
      {isClient
        ? createPortal(
            <div
              role="dialog"
              aria-modal={isOpen ? "true" : undefined}
              aria-label={label}
              aria-hidden={!isOpen}
              className={cn(
                "fixed inset-0 z-[100] flex items-center justify-center bg-onyx transition-opacity duration-200",
                isOpen
                  ? "pointer-events-auto opacity-100"
                  : "pointer-events-none invisible opacity-0",
              )}
            >
        <video
          ref={videoRef}
          playsInline
          preload="metadata"
          poster={posterSrc}
          aria-label={label}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => {
            setIsPlaying(false);
            setHasEnded(true);
          }}
          onClick={handleTogglePlay}
          className="h-full w-full cursor-pointer object-contain bg-onyx"
        >
          <source src={mp4Src} type="video/mp4" />
        </video>

        {/* Top bar: close button */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-end bg-gradient-to-b from-onyx/80 via-onyx/35 to-transparent p-4 sm:p-6">
          <Button
            type="button"
            variant="inverse"
            size="sm"
            onClick={handleClose}
            tabIndex={isOpen ? 0 : -1}
            aria-label="Videoyu kapat"
            className="pointer-events-auto"
          >
            <XIcon data-icon="inline-start" aria-hidden="true" />
            <span>Kapat</span>
          </Button>
        </div>

        {/* Replay overlay when video finishes */}
        {hasEnded && isOpen ? (
          <div className="absolute inset-0 flex items-center justify-center bg-onyx/55 backdrop-blur-[2px]">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button type="button" size="lg" onClick={handleReplay}>
                <RotateCcwIcon data-icon="inline-start" aria-hidden="true" />
                <span>Tekrar izle</span>
              </Button>
              <Button
                type="button"
                variant="inverse"
                size="lg"
                onClick={handleClose}
              >
                <span>Siteye dön</span>
              </Button>
            </div>
          </div>
        ) : null}

        {/* Bottom controls bar */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-onyx/85 via-onyx/40 to-transparent p-4 sm:p-6">
          <Button
            type="button"
            variant={isMuted ? "default" : "inverse"}
            size="sm"
            onClick={handleToggleAudio}
            tabIndex={isOpen ? 0 : -1}
            aria-pressed={!isMuted}
            aria-label={isMuted ? "Sesi aç" : "Sesi kapat"}
            className="pointer-events-auto"
          >
            {isMuted ? (
              <>
                <VolumeXIcon data-icon="inline-start" aria-hidden="true" />
                <span>Sesi aç</span>
              </>
            ) : (
              <>
                <Volume2Icon
                  data-icon="inline-start"
                  className="text-clay"
                  aria-hidden="true"
                />
                <span>Sesi kapat</span>
              </>
            )}
          </Button>

          <div className="pointer-events-auto flex items-center gap-2">
            <Button
              type="button"
              variant="inverse"
              size="icon-lg"
              onClick={handleTogglePlay}
              tabIndex={isOpen ? 0 : -1}
              aria-label={isPlaying ? "Videoyu duraklat" : "Videoyu oynat"}
            >
              {isPlaying ? (
                <PauseIcon aria-hidden="true" />
              ) : (
                <PlayIcon aria-hidden="true" />
              )}
            </Button>
            <Button
              type="button"
              variant="inverse"
              size="icon-lg"
              onClick={handleNativeFullscreen}
              tabIndex={isOpen ? 0 : -1}
              aria-label="Tam ekran"
            >
              <Maximize2Icon aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>,
            document.body,
          )
        : null}
    </>
  );
}
