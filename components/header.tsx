"use client";

import React, { useEffect, useRef } from "react";
import { Waves, Info, Sun, Moon, X } from "lucide-react";
import { useWebHaptics } from "web-haptics/react";
import { ShortcutTooltip } from "./shortcut-tooltip";
import type { Emotion } from "../hooks/use-emotion";

interface HeaderProps {
  resolvedTheme: string | undefined;
  setTheme: (theme: string) => void;
  setIsAboutModalOpen: (open: boolean) => void;
  isMounted: boolean;
  isEmotionEnabled: boolean;
  isLoadingModels?: boolean;
  emotionError?: string | null;
  onDismissEmotionError?: () => void;
  playbackError?: string | null;
  onDismissPlaybackError?: () => void;
  stream?: MediaStream | null;
  dominantEmotion?: Emotion;
  previewVideoRef?: React.RefObject<HTMLVideoElement | null>;
}

export function Header({
  resolvedTheme,
  setTheme,
  setIsAboutModalOpen,
  isMounted,
  isEmotionEnabled,
  isLoadingModels = false,
  emotionError = null,
  onDismissEmotionError,
  playbackError = null,
  onDismissPlaybackError,
  stream,
  dominantEmotion,
  previewVideoRef,
}: HeaderProps) {
  const haptic = useWebHaptics();
  const internalVideoRef = useRef<HTMLVideoElement>(null);
  const videoRef = previewVideoRef ?? internalVideoRef;

  useEffect(() => {
    if (videoRef.current && stream && videoRef.current.srcObject !== stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream, videoRef]);

  const hasStatusPills = Boolean(emotionError || playbackError || isEmotionEnabled);

  return (
    <header className="sticky top-0 z-50 flex flex-shrink-0 flex-wrap items-center justify-between gap-y-2 border-b border-outline-variant/10 bg-surface/80 px-4 py-4 backdrop-blur-md transition-colors duration-500 sm:flex-nowrap sm:px-8 sm:py-5">
      <h1 className="m-0 font-manrope text-xs font-bold tracking-[0.3em] text-on-surface uppercase">
        <button
          type="button"
          onClick={() => {
            void haptic.trigger("medium");
            setIsAboutModalOpen(true);
          }}
          className="group flex items-center gap-3"
          aria-label="Ambia - About"
        >
          <Waves
            className="h-7 w-7 text-primary transition-colors duration-500"
            style={{ color: "var(--dynamic-primary)" }}
          />
          <span className="opacity-80 transition-opacity group-hover:opacity-100">AMBIA</span>
        </button>
      </h1>

      {hasStatusPills && (
        <div className="order-3 flex w-full flex-wrap items-center justify-end gap-2 sm:order-none sm:ml-auto sm:w-auto sm:flex-nowrap sm:pr-2 md:gap-3 md:pr-4">
          {emotionError && (
            <div
              role="alert"
              className="flex max-w-full items-center gap-1.5 rounded-full border border-error/25 bg-error/10 py-1 pr-1 pl-3 text-xs text-error sm:max-w-[16rem]"
            >
              <span className="truncate">{emotionError}</span>
              {onDismissEmotionError && (
                <button
                  type="button"
                  onClick={onDismissEmotionError}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-error/15"
                  aria-label="Dismiss Mood Sync error"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          )}

          {playbackError && (
            <div
              role="alert"
              className="flex max-w-full items-center gap-1.5 rounded-full border border-error/25 bg-error/10 py-1 pr-1 pl-3 text-xs text-error sm:max-w-[16rem]"
            >
              <span className="truncate">{playbackError}</span>
              {onDismissPlaybackError && (
                <button
                  type="button"
                  onClick={onDismissPlaybackError}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-error/15"
                  aria-label="Dismiss playback error"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          )}

          {isEmotionEnabled && !stream && !emotionError && (
            <div
              role="status"
              className="flex items-center gap-2 rounded-full border border-outline-variant/15 bg-surface-container-high/80 px-3 py-1.5 text-xs text-on-surface-variant backdrop-blur-xl"
            >
              <span>{isLoadingModels ? "Loading Mood Sync…" : "Allow camera (on-device)…"}</span>
            </div>
          )}

          {isEmotionEnabled && (
            <div
              className={
                stream
                  ? "flex items-center gap-2 rounded-full border border-outline-variant/15 bg-surface-container-high/80 p-1 pr-3 shadow-lg backdrop-blur-xl md:gap-3"
                  : "sr-only"
              }
            >
              <div className="relative h-8 w-8 overflow-hidden rounded-full bg-surface-container-highest">
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  playsInline
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full scale-x-[-1] object-cover"
                />
              </div>
              {stream && (
                <div className="flex flex-col justify-center">
                  <span className="hidden text-[10px] font-bold tracking-wider text-on-surface-variant uppercase sm:block">
                    Mood Sync
                  </span>
                  <span
                    className="text-xs leading-none font-medium capitalize transition-colors duration-500 sm:text-sm"
                    style={{ color: "var(--dynamic-primary)" }}
                  >
                    {dominantEmotion || "Detecting..."}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      <div className="flex items-center gap-1 md:gap-4">
        <ShortcutTooltip shortcut="A" position="bottom">
          <button
            type="button"
            onClick={() => {
              void haptic.trigger("light");
              setIsAboutModalOpen(true);
            }}
            className="flex h-11 w-11 items-center justify-center rounded-full text-on-surface-variant transition-[color,background-color,transform] duration-150 hover:bg-on-surface/5 hover:text-on-surface active:scale-90"
            aria-label="About"
          >
            <Info className="h-5 w-5" />
          </button>
        </ShortcutTooltip>
        <ShortcutTooltip shortcut="M" position="bottom">
          <button
            type="button"
            onClick={() => {
              void haptic.trigger("light");
              setTheme(resolvedTheme === "dark" ? "light" : "dark");
            }}
            className="flex h-11 w-11 items-center justify-center rounded-full text-on-surface-variant transition-[color,background-color,transform] duration-150 hover:bg-on-surface/5 hover:text-on-surface active:scale-90"
            aria-label={
              !isMounted
                ? "Toggle theme"
                : resolvedTheme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
            }
          >
            {!isMounted ? (
              <Sun className="h-5 w-5 opacity-0" aria-hidden="true" />
            ) : resolvedTheme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </button>
        </ShortcutTooltip>
      </div>
    </header>
  );
}
