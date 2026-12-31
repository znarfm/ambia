"use client";

import { useEffect, useRef } from "react";
import type { Emotion } from "./use-emotion";
import type { NoiseType } from "./use-noise";
import { useWebHaptics } from "web-haptics/react";

interface EmotionNoiseProps {
  dominantEmotion: Emotion;
  activeNoise: NoiseType;
  setActiveNoise: (noise: NoiseType) => void;
  scrollToSection: (index: number) => void;
}

export function useEmotionNoise({
  dominantEmotion,
  activeNoise,
  setActiveNoise,
  scrollToSection,
}: EmotionNoiseProps) {
  const haptic = useWebHaptics();
  const prevEmotionRef = useRef<Emotion>(null);

  useEffect(() => {
    if (!dominantEmotion) {
      return;
    }
    if (dominantEmotion === prevEmotionRef.current) {
      return;
    }

    prevEmotionRef.current = dominantEmotion;

    let targetNoise: NoiseType | null = null;
    let hapticTimer: ReturnType<typeof setTimeout> | undefined;

    switch (dominantEmotion) {
      case "angry":
      case "fearful":
      case "disgusted":
        targetNoise = "brown";
        void haptic.trigger("heavy"); // single slow pulse
        break;
      case "neutral":
      case "surprised":
        targetNoise = "pink";
        // no haptic
        break;
      case "happy":
      case "sad":
        targetNoise = "white";
        // mock short double-pulse
        void haptic.trigger("selection");
        hapticTimer = setTimeout(() => {
          void haptic.trigger("selection");
        }, 150);
        break;
    }

    if (targetNoise && targetNoise !== activeNoise) {
      setActiveNoise(targetNoise);

      const NOISE_TYPES: Array<NoiseType> = ["white", "pink", "brown"];
      const idx = NOISE_TYPES.indexOf(targetNoise);
      if (idx !== -1) {
        scrollToSection(idx);
      }
    }

    return () => {
      if (hapticTimer !== undefined) {
        clearTimeout(hapticTimer);
      }
    };
  }, [dominantEmotion, activeNoise, setActiveNoise, scrollToSection, haptic]);
}
