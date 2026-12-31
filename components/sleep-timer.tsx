"use client";

import React, { useRef, useState } from "react";
import { Timer, Plus } from "lucide-react";
import { ShortcutTooltip } from "./shortcut-tooltip";

const BASE_TIMERS = ["15", "30", "60"];
const PRESET_TIMERS = new Set(BASE_TIMERS.map((m) => `${m}M`));

interface SleepTimerProps {
  timeLeft: number | null;
  activeTimer: string | null;
  formatTime: (secs: number) => string;
  handleTimerSelect: (mins: string | null) => void;
  setIsTimerModalOpen: (open: boolean) => void;
}

export function SleepTimer({
  timeLeft,
  activeTimer,
  formatTime,
  handleTimerSelect,
  setIsTimerModalOpen,
}: SleepTimerProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const isCustomTimerActive = activeTimer !== null && !PRESET_TIMERS.has(activeTimer);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape" && isExpanded) {
      e.preventDefault();
      setIsExpanded(false);
      requestAnimationFrame(() => triggerRef.current?.focus());
    }
  };

  if (timeLeft === null && !isExpanded) {
    return (
      <div className="order-3 flex items-center justify-center md:order-1 md:justify-start">
        <ShortcutTooltip shortcut="T">
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setIsExpanded(true)}
            className="flex h-11 items-center gap-2 rounded-full border border-outline-variant/20 bg-surface-variant/40 px-4 text-xs font-semibold text-on-surface-variant transition-[color,background-color,transform] duration-150 hover:bg-surface-variant/70 hover:text-on-surface active:scale-95"
            aria-expanded={false}
            aria-label="Open sleep timer options"
          >
            <Timer className="h-4 w-4" />
            <span>Timer</span>
          </button>
        </ShortcutTooltip>
      </div>
    );
  }

  return (
    <div
      onKeyDown={handleKeyDown}
      className="order-3 flex flex-wrap items-center justify-center gap-2 md:order-1 md:justify-start"
    >
      {timeLeft !== null && (
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          className="flex h-11 items-center gap-2 rounded-xl border border-outline-variant/20 bg-surface-variant/30 px-3 transition-colors hover:bg-surface-variant/60"
          aria-expanded={isExpanded}
          aria-label={`Sleep timer remaining: ${formatTime(timeLeft)}. Toggle options.`}
        >
          <Timer className="h-4 w-4" style={{ color: "var(--dynamic-primary)" }} />
          <span
            role="timer"
            className="min-w-[45px] font-mono text-sm font-bold tabular-nums"
            style={{ color: "var(--dynamic-primary)" }}
          >
            {formatTime(timeLeft)}
          </span>
        </button>
      )}
      {(isExpanded || timeLeft === null) && (
        <div className="flex animate-chip-in flex-wrap justify-center gap-2">
          {BASE_TIMERS.map((mins) => (
            <button
              key={mins}
              type="button"
              onClick={() => {
                handleTimerSelect(mins === activeTimer?.replace("M", "") ? null : mins);
                setIsExpanded(false);
              }}
              className="flex h-11 w-11 items-center justify-center rounded-xl border text-xs font-bold tracking-tight transition-[color,background-color,border-color,transform] duration-150 active:scale-95"
              style={{
                backgroundColor:
                  activeTimer === `${mins}M`
                    ? "var(--dynamic-container)"
                    : "var(--color-surface-variant)",
                borderColor:
                  activeTimer === `${mins}M`
                    ? "transparent"
                    : "color-mix(in srgb, var(--color-outline-variant) 20%, transparent)",
                color:
                  activeTimer === `${mins}M` ? "var(--dynamic-primary)" : "var(--color-on-surface)",
              }}
              aria-label={`${mins} minute sleep timer`}
              aria-pressed={activeTimer === `${mins}M`}
            >
              {mins}m
            </button>
          ))}
          <ShortcutTooltip shortcut="T">
            <button
              type="button"
              onClick={() => {
                setIsTimerModalOpen(true);
                setIsExpanded(false);
              }}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-outline-variant/20 bg-surface-variant text-xs font-bold text-on-surface transition-[color,background-color,border-color,transform] duration-150 hover:bg-surface-variant/80 hover:text-primary active:scale-95"
              style={{
                backgroundColor: isCustomTimerActive ? "var(--dynamic-container)" : undefined,
                color: isCustomTimerActive ? "var(--dynamic-primary)" : undefined,
                borderColor: isCustomTimerActive ? "transparent" : undefined,
              }}
              aria-label="Set custom timer"
              aria-pressed={isCustomTimerActive}
            >
              {isCustomTimerActive && activeTimer ? (
                `${activeTimer.replace("M", "")}m`
              ) : (
                <Plus className="h-5 w-5" />
              )}
            </button>
          </ShortcutTooltip>
        </div>
      )}
      {timeLeft !== null && (
        <button
          type="button"
          onClick={() => {
            handleTimerSelect(null);
            setIsExpanded(false);
          }}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-error/20 bg-error/10 text-xs font-bold text-error transition-[background-color,transform] duration-150 hover:bg-error/20 active:scale-95"
          aria-label="Turn off timer"
        >
          OFF
        </button>
      )}
    </div>
  );
}
