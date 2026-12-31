import React from "react";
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
  const isCustomTimerActive = activeTimer !== null && !PRESET_TIMERS.has(activeTimer);

  return (
    <div className="order-3 flex items-center justify-center gap-3 md:order-1 md:justify-start">
      <div className="flex items-center gap-2 rounded-xl border border-outline-variant/10 bg-surface-variant/30 px-3 py-2.5">
        <Timer
          className="h-4 w-4 transition-colors duration-500"
          style={{
            color: timeLeft ? "var(--dynamic-primary)" : "var(--color-on-surface-variant)",
          }}
        />
        {timeLeft !== null && (
          <span
            className="min-w-[45px] font-mono text-sm font-bold tabular-nums transition-colors duration-500"
            style={{ color: "var(--dynamic-primary)" }}
            aria-label={`Sleep timer remaining: ${formatTime(timeLeft)}`}
          >
            {formatTime(timeLeft)}
          </span>
        )}
      </div>
      <div className="flex gap-2">
        {BASE_TIMERS.map((mins) => (
          <button
            key={mins}
            type="button"
            onClick={() => handleTimerSelect(mins === activeTimer?.replace("M", "") ? null : mins)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border text-[10px] font-bold tracking-tight transition-all active:scale-95"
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
            {mins}
          </button>
        ))}
        <ShortcutTooltip shortcut="T">
          <button
            type="button"
            onClick={() => setIsTimerModalOpen(true)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-outline-variant/20 bg-surface-variant text-on-surface transition-all hover:bg-surface-variant/80 hover:text-primary active:scale-95"
            style={{
              backgroundColor: isCustomTimerActive ? "var(--dynamic-container)" : undefined,
              color: isCustomTimerActive ? "var(--dynamic-primary)" : undefined,
            }}
            aria-label="Set custom timer"
          >
            <Plus className="h-5 w-5" />
          </button>
        </ShortcutTooltip>
        {timeLeft !== null && (
          <button
            type="button"
            onClick={() => handleTimerSelect(null)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-error/20 bg-error/10 text-[10px] font-bold text-error transition-all hover:bg-error/20 active:scale-95"
            aria-label="Turn off timer"
          >
            OFF
          </button>
        )}
      </div>
    </div>
  );
}
