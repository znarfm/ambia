import React from "react";
import { Volume1, Volume2 } from "lucide-react";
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
      <ShortcutTooltip shortcut="LEFT / RIGHT" className="w-full md:w-48">
        <div
          className="group flex w-full max-w-[200px] items-center gap-3 md:w-48"
          onWheel={handleVolumeWheel}
        >
          <button
            type="button"
            onClick={() => setVolume((v) => Math.max(0, v - 5))}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-on-surface transition-colors hover:bg-on-surface/5 active:scale-90"
            aria-label="Decrease volume"
          >
            {volume === 0 ? (
              <Volume1 className="h-4 w-4 text-error" />
            ) : (
              <Volume1 className="h-4 w-4" />
            )}
          </button>

          <div
            className="relative flex h-11 flex-grow cursor-pointer items-center rounded-full focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-surface"
            style={{ ["--tw-ring-color" as string]: "var(--dynamic-primary)" }}
          >
            <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-on-surface/15">
              <div
                className="absolute top-0 left-0 h-full transition-all duration-75"
                style={{
                  width: `${volume}%`,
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
            />
          </div>

          <button
            type="button"
            onClick={() => setVolume((v) => Math.min(100, v + 5))}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-on-surface transition-colors hover:bg-on-surface/5 active:scale-90"
            aria-label="Increase volume"
          >
            <Volume2 className="h-4 w-4" />
          </button>
        </div>
      </ShortcutTooltip>
    </div>
  );
}
