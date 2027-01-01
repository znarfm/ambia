"use client";

import React from "react";
import { Drawer } from "vaul";
import { X, ExternalLink, Info, BookOpen, MonitorPlay, Smile } from "lucide-react";
import { useWebHaptics } from "web-haptics/react";

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  isEmotionEnabled: boolean;
  onToggleEmotion: () => void;
  isShortcutsEnabled: boolean;
  onToggleShortcuts: () => void;
  isLoadingModels?: boolean;
  emotionError?: string | null;
}

export const AboutModal: React.FC<AboutModalProps> = ({
  isOpen,
  onClose,
  isEmotionEnabled,
  onToggleEmotion,
  isShortcutsEnabled,
  onToggleShortcuts,
  isLoadingModels = false,
  emotionError = null,
}) => {
  const haptic = useWebHaptics();

  return (
    <Drawer.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          void haptic.trigger("light");
          onClose();
        }
      }}
    >
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50" />
        <Drawer.Content
          aria-describedby={undefined}
          className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[90dvh] w-[92%] max-w-lg flex-col overflow-hidden rounded-t-[2.5rem] border-t border-outline-variant/20 bg-surface-container-high text-on-surface shadow-2xl backdrop-blur-3xl sm:inset-x-auto sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:w-full sm:rounded-3xl sm:border"
        >
          <div className="shrink-0 px-8 pt-6 pb-4 sm:px-10 sm:pt-8 sm:pb-5">
            <Drawer.Handle className="mx-auto mb-6 h-1.5 w-12 rounded-full bg-on-surface/15 sm:hidden" />
            <div className="flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className="shrink-0 rounded-xl bg-primary/10 p-2.5"
                  style={{ color: "var(--dynamic-primary)" }}
                >
                  <Info className="h-6 w-6 shrink-0" />
                </div>
                <Drawer.Title className="text-3xl font-bold tracking-tight">
                  About Ambia
                </Drawer.Title>
              </div>
              <Drawer.Close
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-on-surface-variant transition-[color,background-color,transform] duration-150 hover:bg-on-surface/5 hover:text-on-surface active:scale-90"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </Drawer.Close>
            </div>
          </div>

          <div className="dialog-scroll min-h-0 flex-1 overflow-y-auto px-8 pt-1 pb-8 sm:px-10 sm:pb-10">
            <div className="space-y-8">
              <p className="text-lg leading-relaxed font-light text-on-surface-variant">
                A simple, calming sound space designed to help you focus, relax, and breathe easier.
              </p>

              <div className="space-y-4">
                <h3 className="text-xs font-bold tracking-[0.2em] text-on-surface-variant uppercase">
                  Science & Research
                </h3>
                <p className="text-sm leading-relaxed text-on-surface-variant">
                  Research shows that red (
                  <span className="font-bold" style={{ color: "var(--noise-brown-text)" }}>
                    Brown
                  </span>
                  ian) and{" "}
                  <span className="font-bold" style={{ color: "var(--noise-pink-text)" }}>
                    pink
                  </span>{" "}
                  noise can enhance productivity, executive function, and working memory. While{" "}
                  <span className="font-bold">white</span> noise may improve focus for individuals
                  with ADHD, scientific evidence regarding its effectiveness for sleep remains
                  inconsistent across different populations. Ambia offers a customizable utility to
                  mask distractions and stabilize your acoustic environment.
                </p>
                <div className="flex flex-col gap-3">
                  <a
                    href="https://youtu.be/-rUBgPiQngg?t=335"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center gap-2 rounded-full border border-on-surface/5 bg-on-surface/5 px-4 py-3 text-left text-xs font-medium transition-colors duration-200 hover:bg-on-surface/10"
                  >
                    <MonitorPlay className="h-3.5 w-3.5 shrink-0" />
                    <span className="flex-grow">Types of Noise and Their Names</span>
                    <ExternalLink className="h-3 w-3 shrink-0 opacity-50" />
                  </a>
                  <a
                    href="https://acoustics.asn.au/conference_proceedings/AAS2024/papers/p76.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center gap-2 rounded-full border border-on-surface/5 bg-on-surface/5 px-4 py-3 text-left text-xs font-medium transition-colors duration-200 hover:bg-on-surface/10"
                  >
                    <BookOpen className="h-3.5 w-3.5 shrink-0" />
                    <span className="flex-grow">
                      The effect of white noise and “coloured” noise on cognition and sleep
                    </span>
                    <ExternalLink className="h-3 w-3 shrink-0 opacity-50" />
                  </a>
                  <a
                    href="https://journals.lww.com/nohe/fulltext/2020/22040/spectral_content__colour__of_noise_exposure.3.aspx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center gap-2 rounded-full border border-on-surface/5 bg-on-surface/5 px-4 py-3 text-left text-xs font-medium transition-colors duration-200 hover:bg-on-surface/10"
                  >
                    <BookOpen className="h-3.5 w-3.5 shrink-0" />
                    <span className="flex-grow">
                      Spectral Content (color) of Noise Exposure Affects Work Efficiency
                    </span>
                    <ExternalLink className="h-3 w-3 shrink-0 opacity-50" />
                  </a>
                </div>
              </div>
              <div className="space-y-3 rounded-2xl border border-outline-variant/20 bg-surface-container-highest/30 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <Smile
                      className="h-4 w-4 shrink-0"
                      style={{ color: "var(--dynamic-primary)" }}
                    />
                    <div>
                      <h3 className="text-xs font-bold tracking-[0.2em] text-on-surface uppercase">
                        Mood Sync (Experimental)
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-on-surface-variant">
                        All processing stays on your device — camera frames never leave your browser
                        and Mood Sync resets off on reload.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onToggleEmotion}
                    aria-pressed={isEmotionEnabled}
                    aria-label="Toggle Mood Sync"
                    className={`min-h-11 shrink-0 rounded-full border px-5 py-2 text-xs font-bold transition-[color,background-color,border-color,transform] duration-150 active:scale-95 ${
                      isEmotionEnabled
                        ? "border-transparent"
                        : "border-outline-variant/20 bg-surface-variant text-on-surface"
                    }`}
                    style={
                      isEmotionEnabled
                        ? {
                            backgroundColor: "var(--dynamic-container)",
                            color: "var(--dynamic-primary)",
                          }
                        : undefined
                    }
                  >
                    {isEmotionEnabled ? (isLoadingModels ? "Loading…" : "On") : "Enable"}
                  </button>
                </div>
                {emotionError && (
                  <p role="alert" className="text-xs font-medium text-error">
                    {emotionError}
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xs font-bold tracking-[0.2em] text-on-surface-variant uppercase">
                    Keyboard Shortcuts
                  </h3>
                  <button
                    type="button"
                    onClick={onToggleShortcuts}
                    aria-pressed={isShortcutsEnabled}
                    aria-label="Toggle single-key shortcuts"
                    className={`min-h-11 shrink-0 rounded-full border px-4 py-1 text-xs font-bold transition-[color,background-color,border-color,transform] duration-150 active:scale-95 ${
                      isShortcutsEnabled
                        ? "border-transparent"
                        : "border-outline-variant/20 bg-surface-variant text-on-surface-variant"
                    }`}
                    style={
                      isShortcutsEnabled
                        ? {
                            backgroundColor: "var(--dynamic-container)",
                            color: "var(--dynamic-primary)",
                          }
                        : undefined
                    }
                  >
                    {isShortcutsEnabled ? "Single-key: On" : "Single-key: Off"}
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-on-surface-variant">
                  {[
                    ["SPACE", "Play / pause"],
                    ["↑ / ↓", "Switch noise"],
                    ["← / →", "Volume ±5%"],
                    ["T", "Custom timer"],
                    ["M", "Light / dark"],
                    ["E", "Mood Sync"],
                    ["A", "About"],
                  ].map(([key, action]) => (
                    <div key={key} className="flex items-center justify-between gap-2">
                      <span>{action}</span>
                      <kbd className="rounded-md border border-outline-variant/20 bg-surface-container-highest/80 px-1.5 py-0.5 font-mono text-xs font-semibold text-on-surface">
                        {key}
                      </kbd>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-10 text-center">
              <p
                className="text-xs font-bold tracking-[0.3em] uppercase transition-colors duration-500"
                style={{
                  color: "var(--dynamic-primary)",
                  textShadow: "0 0 12px var(--dynamic-glow)",
                }}
              >
                <a
                  href="https://meinard.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-opacity hover:opacity-100"
                >
                  znarfm
                </a>{" "}
                /{" "}
                <a
                  href="https://github.com/znarfm/ambia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-opacity hover:opacity-100"
                >
                  ambia
                </a>
              </p>
            </div>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
};
