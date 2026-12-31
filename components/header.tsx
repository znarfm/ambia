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
}: HeaderProps) {
  const haptic = useWebHaptics();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <header className="sticky top-0 z-50 flex flex-shrink-0 items-center justify-between border-b border-outline-variant/10 bg-surface/80 px-8 py-5 backdrop-blur-md transition-colors duration-500">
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
        <h1 className="font-manrope text-xs font-bold tracking-[0.3em] text-on-surface uppercase opacity-80 transition-opacity group-hover:opacity-100">
          AMBIA
        </h1>
      </button>
      <div className="flex items-center gap-1 md:gap-4">
        {emotionError && (
          <div
            role="alert"
            className="flex max-w-[14rem] items-center gap-2 rounded-full border border-error/25 bg-error/10 px-3 py-1.5 text-xs text-error"
          >
            <span className="truncate">{emotionError}</span>
            {onDismissEmotionError && (
              <button
                type="button"
                onClick={onDismissEmotionError}
                className="shrink-0 rounded-full p-0.5 hover:bg-error/15"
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
            className="flex max-w-[14rem] items-center gap-2 rounded-full border border-error/25 bg-error/10 px-3 py-1.5 text-xs text-error"
          >
            <span className="truncate">{playbackError}</span>
            {onDismissPlaybackError && (
              <button
                type="button"
                onClick={onDismissPlaybackError}
                className="shrink-0 rounded-full p-0.5 hover:bg-error/15"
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

        {isEmotionEnabled && stream && (
          <div className="flex items-center gap-2 rounded-full border border-outline-variant/15 bg-surface-container-high/80 p-1 pr-3 shadow-lg backdrop-blur-xl md:gap-3">
            <div className="relative h-8 w-8 overflow-hidden rounded-full bg-surface-container-highest">
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                className="absolute inset-0 h-full w-full scale-x-[-1] object-cover"
              />
            </div>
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
          </div>
        )}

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
