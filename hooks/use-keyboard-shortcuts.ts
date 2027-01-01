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
  isDisabled?: boolean;
  isSingleKeyDisabled?: boolean;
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
  isDisabled = false,
  isSingleKeyDisabled = false,
}: ShortcutOptions) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isDisabled || e.metaKey || e.ctrlKey || e.altKey) {
        return;
      }

      const target = e.target;
      const isEditable =
        target !== null &&
        typeof target === "object" &&
        (("tagName" in target &&
          (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.tagName === "SELECT")) ||
          ("isContentEditable" in target && target.isContentEditable === true));

      if (isEditable) {
        return;
      }

      const isInteractiveControl =
        target !== null &&
        typeof target === "object" &&
        "tagName" in target &&
        (target.tagName === "BUTTON" || target.tagName === "A");

      switch (e.key.toLowerCase()) {
        case " ":
          if (isInteractiveControl) {
            return;
          }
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
          if (isSingleKeyDisabled) {
            return;
          }
          onToggleTheme();
          break;
        case "t":
          if (isSingleKeyDisabled) {
            return;
          }
          onOpenTimer();
          break;
        case "a":
          if (isSingleKeyDisabled) {
            return;
          }
          onOpenAbout();
          break;
        case "e":
          if (isSingleKeyDisabled) {
            return;
          }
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
    isDisabled,
    isSingleKeyDisabled,
  ]);
}
