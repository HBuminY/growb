"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Maximize2Icon,
  PauseIcon,
  PlayIcon,
  RotateCcwIcon,
  Volume2Icon,
  VolumeXIcon,
  XIcon,
} from "lucide-react";

import { HexDot } from "@/components/growb-logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type HeroVideoTriggerProps = {
  mp4Src: string;
  posterSrc: string;
  label: string;
  buttonLabel?: string;
  className?: string;
};

export function HeroVideoTrigger({
  mp4Src,
  posterSrc,
  label,
  buttonLabel = "Tanıtım filmimiz",
  className,
}: HeroVideoTriggerProps) {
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
      <div className={cn("flex flex-col items-start gap-2.5", className)}>
        <Button
          type="button"
          size="xl"
          onClick={handleOpen}
          className="h-14 gap-3.5 px-7 text-lg sm:h-16 sm:px-8 sm:text-xl"
        >
          <span className="inline-flex size-8 items-center justify-center rounded-[3px] bg-onyx text-clay sm:size-9">
            <PlayIcon className="size-4 translate-x-[0.5px] fill-current sm:size-4.5" aria-hidden="true" />
          </span>
          <span>{buttonLabel}</span>
        </Button>
      </div>

      {/* Full-screen theater video overlay (mounted so click triggers unmuted play synchronously) */}
      <div
        role="dialog"
        aria-modal={isOpen ? "true" : undefined}
        aria-label={label}
        aria-hidden={!isOpen}
        className={cn(
          "fixed inset-0 z-50 flex items-center justify-center bg-onyx transition-opacity duration-200",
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
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-onyx/80 via-onyx/35 to-transparent p-4 sm:p-6">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-paper/85">
            <HexDot className="text-clay" />
            <span>GrowB · Dijital Büyüme Ajansı</span>
          </span>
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
      </div>
    </>
  );
}
