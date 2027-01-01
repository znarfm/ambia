"use client";

import type { Dispatch, SetStateAction, RefObject } from "react";
import { useEffect } from "react";
import { NOISE_TYPES } from "./use-noise";
import type { NoiseType } from "./use-noise";

interface PersistenceProps {
  volume: number;
  setVolume: Dispatch<SetStateAction<number>>;
  activeNoise: NoiseType;
  setActiveNoise: Dispatch<SetStateAction<NoiseType>>;
  shortcutsEnabled: boolean;
  setShortcutsEnabled: Dispatch<SetStateAction<boolean>>;
  setAudioVolume: (volume: number) => void;
  isMounted: boolean;
  setIsMounted: Dispatch<SetStateAction<boolean>>;
  sectionsRef: RefObject<Array<HTMLElement | null>>;
}

export function useAmbiaPersistence({
  volume,
  setVolume,
  activeNoise,
  setActiveNoise,
  shortcutsEnabled,
  setShortcutsEnabled,
  setAudioVolume,
  isMounted,
  setIsMounted,
  sectionsRef,
}: PersistenceProps) {
  // Load persistence
  useEffect(() => {
    const savedVolume = localStorage.getItem("ambia_volume");
    const savedNoise = localStorage.getItem("ambia_noise");
    const savedShortcuts = localStorage.getItem("ambia_shortcuts_enabled");
    let scrollTimer: ReturnType<typeof setTimeout> | undefined;

    setIsMounted(true);
    if (savedShortcuts === "false") {
      setShortcutsEnabled(false);
    }
    if (savedVolume) {
      const parsedVolume = Number.parseInt(savedVolume, 10);
      if (!Number.isNaN(parsedVolume)) {
        setVolume(Math.min(100, Math.max(0, parsedVolume)));
      }
    }
    const matchedNoise = savedNoise
      ? NOISE_TYPES.find((t: NoiseType) => t === savedNoise)
      : undefined;
    if (matchedNoise) {
      setActiveNoise(matchedNoise);
      scrollTimer = setTimeout(() => {
        const idx = NOISE_TYPES.indexOf(matchedNoise);
        if (idx !== -1) {
          sectionsRef.current?.[idx]?.scrollIntoView({ behavior: "instant" });
        }
      }, 0);
    }

    return () => {
      if (scrollTimer !== undefined) {
        clearTimeout(scrollTimer);
      }
    };
  }, [setVolume, setActiveNoise, setShortcutsEnabled, setIsMounted, sectionsRef]);

  // Save persistence
  useEffect(() => {
    if (!isMounted) {
      return;
    }
    localStorage.setItem("ambia_volume", volume.toString());
    localStorage.setItem("ambia_noise", activeNoise);
    localStorage.setItem("ambia_shortcuts_enabled", shortcutsEnabled.toString());
    setAudioVolume(volume);
  }, [volume, activeNoise, shortcutsEnabled, isMounted, setAudioVolume]);
}
