import React from "react";
import { Volume1, Volume2, VolumeX } from "lucide-react";
import { useWebHaptics } from "web-haptics/react";
import { ShortcutTooltip } from "./shortcut-tooltip";

interface VolumeSliderProps {
  volume: number;
  setVolume: (v: number | ((prev: number) => number)) => void;
  handleVolumeWheel: (e: React.WheelEvent) => void;
}

export function VolumeSlider({ volume, setVolume, handleVolumeWheel }: VolumeSliderProps) {
  const haptic = useWebHaptics();

  return (
    <div className="order-2 flex items-center justify-center gap-4 md:order-3 md:justify-end">
      <ShortcutTooltip shortcut="LEFT / RIGHT" className="w-full md:w-56">
        <div
          className="group flex w-full max-w-[240px] items-center gap-2 md:w-56"
          onWheel={handleVolumeWheel}
        >
          <button
            type="button"
            onClick={() => {
              void haptic.trigger("selection");
              setVolume((v) => Math.max(0, v - 5));
            }}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-on-surface transition-[color,background-color,transform] duration-150 hover:bg-on-surface/5 active:scale-90"
            aria-label="Decrease volume"
          >
            {volume === 0 ? (
              <VolumeX className="h-4 w-4 text-error" />
            ) : (
              <Volume1 className="h-4 w-4" />
            )}
          </button>

          <div
            className="relative flex h-11 flex-grow cursor-pointer items-center rounded-full focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-surface"
            style={{ ["--tw-ring-color" as string]: "var(--dynamic-primary)" }}
          >
            <div className="relative h-1.5 w-full rounded-full bg-on-surface/15">
              <div
                className="absolute top-0 left-0 h-full rounded-full transition-[width,background-color] duration-75"
                style={{
                  width: `${volume}%`,
                  backgroundColor: "var(--dynamic-primary)",
                }}
              ></div>
              <div
                className="pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-sm transition-[left,background-color] duration-75"
                style={{
                  left: `${volume}%`,
                  backgroundColor: "var(--dynamic-primary)",
                }}
              ></div>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => {
                void haptic.trigger("selection");
                setVolume(Number.parseInt(e.target.value, 10));
              }}
              className="absolute inset-0 z-10 h-full w-full cursor-pointer touch-none opacity-0"
              aria-label="Volume slider"
              aria-valuetext={`${volume}%`}
            />
          </div>

          <button
            type="button"
            onClick={() => {
              void haptic.trigger("selection");
              setVolume((v) => Math.min(100, v + 5));
            }}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-on-surface transition-[color,background-color,transform] duration-150 hover:bg-on-surface/5 active:scale-90"
            aria-label="Increase volume"
          >
            <Volume2 className="h-4 w-4" />
          </button>
        </div>
      </ShortcutTooltip>
    </div>
  );
}
