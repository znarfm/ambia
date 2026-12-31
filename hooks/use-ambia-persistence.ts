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
  setAudioVolume: (volume: number) => void;
  isMounted: boolean;
  setIsMounted: Dispatch<SetStateAction<boolean>>;
  sectionsRef: RefObject<Array<HTMLElement | null>>;
  isEmotionEnabled?: boolean;
  setIsEmotionEnabled?: Dispatch<SetStateAction<boolean>>;
}

export function useAmbiaPersistence({
  volume,
  setVolume,
  activeNoise,
  setActiveNoise,
  setAudioVolume,
  isMounted,
  setIsMounted,
  sectionsRef,
  isEmotionEnabled,
  setIsEmotionEnabled,
}: PersistenceProps) {
  // Load persistence
  useEffect(() => {
    const savedVolume = localStorage.getItem("ambia_volume");
    const savedNoise = localStorage.getItem("ambia_noise");
    const savedEmotion = localStorage.getItem("ambia_emotion_enabled");
    let scrollTimer: ReturnType<typeof setTimeout> | undefined;

    setIsMounted(true);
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
    if (savedEmotion && setIsEmotionEnabled) {
      setIsEmotionEnabled(savedEmotion === "true");
    }

    return () => {
      if (scrollTimer !== undefined) {
        clearTimeout(scrollTimer);
      }
    };
  }, [setVolume, setActiveNoise, setIsMounted, sectionsRef, setIsEmotionEnabled]);

  // Save persistence
  useEffect(() => {
    if (!isMounted) {
      return;
    }
    localStorage.setItem("ambia_volume", volume.toString());
    localStorage.setItem("ambia_noise", activeNoise);
    if (isEmotionEnabled !== undefined) {
      localStorage.setItem("ambia_emotion_enabled", isEmotionEnabled.toString());
    }
    setAudioVolume(volume);
  }, [volume, activeNoise, isMounted, setAudioVolume, isEmotionEnabled]);
}
