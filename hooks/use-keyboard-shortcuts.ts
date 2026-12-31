"use client";

import { useEffect } from "react";

interface ShortcutOptions {
  onPlayPause: () => void;
  onPrevSection: () => void;
  onNextSection: () => void;
  onVolUp: () => void;
  onVolDown: () => void;
  onToggleTheme: () => void;
  onOpenTimer: () => void;
  onOpenAbout: () => void;
  onToggleEmotion?: () => void;
}

export function useKeyboardShortcuts({
  onPlayPause,
  onPrevSection,
  onNextSection,
  onVolUp,
  onVolDown,
  onToggleTheme,
  onOpenTimer,
  onOpenAbout,
  onToggleEmotion,
}: ShortcutOptions) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target;
      if (
        target !== null &&
        typeof target === "object" &&
        "tagName" in target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA")
      ) {
        return;
      }

      switch (e.key.toLowerCase()) {
        case " ":
          e.preventDefault();
          onPlayPause();
          break;
        case "arrowup":
          e.preventDefault();
          onPrevSection();
          break;
        case "arrowdown":
          e.preventDefault();
          onNextSection();
          break;
        case "arrowleft":
          e.preventDefault();
          onVolDown();
          break;
        case "arrowright":
          e.preventDefault();
          onVolUp();
          break;
        case "m":
          onToggleTheme();
          break;
        case "t":
          onOpenTimer();
          break;
        case "a":
          onOpenAbout();
          break;
        case "e":
          if (onToggleEmotion) {
            onToggleEmotion();
          }
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    onPlayPause,
    onPrevSection,
    onNextSection,
    onVolUp,
    onVolDown,
    onToggleTheme,
    onOpenTimer,
    onOpenAbout,
    onToggleEmotion,
  ]);
}
