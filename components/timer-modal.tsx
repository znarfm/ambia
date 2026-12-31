"use client";

import React, { useState, useRef } from "react";
import { X, Timer } from "lucide-react";
import { useWebHaptics } from "web-haptics/react";
import { useModal } from "@/hooks/use-modal";

interface TimerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSetCustomTimer: (minutes: number) => void;
  activeNoise: string;
}

function parseMinutes(value: string): number | null {
  const trimmed = value.trim();
  if (!/^\d+$/.test(trimmed)) {
    return null;
  }
  const mins = Number.parseInt(trimmed, 10);
  if (mins < 1 || mins > 720) {
    return null;
  }
  return mins;
}

export const TimerModal: React.FC<TimerModalProps> = ({
  isOpen,
  onClose,
  onSetCustomTimer,
  activeNoise,
}) => {
  const haptic = useWebHaptics();
  const [customValue, setCustomValue] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { dialogRef, isAnimate, handleClose } = useModal({ isOpen, onClose });

  const parsedMinutes = parseMinutes(customValue);
  const isValid = parsedMinutes !== null;

  const handleSubmit = React.useCallback(() => {
    const mins = parseMinutes(customValue);
    if (mins === null) {
      setValidationError("Enter a whole number between 1 and 720 minutes.");
      return;
    }
    void haptic.trigger("medium");
    setValidationError(null);
    onSetCustomTimer(mins);
    setCustomValue("");
    handleClose();
  }, [customValue, onSetCustomTimer, handleClose, haptic]);

  React.useEffect(() => {
    if (isOpen) {
      // Small delay to ensure modal is visible/rendered
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="timer-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        handleClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
      className={`fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none flex-col justify-end overflow-hidden bg-transparent p-0 backdrop:bg-black/60 backdrop:backdrop-blur-md backdrop:transition-opacity backdrop:duration-[220ms] open:flex sm:items-center sm:justify-center sm:overflow-y-auto sm:p-6 ${
        isAnimate ? "backdrop:opacity-100" : "backdrop:opacity-0"
      }`}
    >
      <div
        className={`relative mx-auto flex max-h-[90dvh] w-[92%] max-w-sm flex-col overflow-hidden rounded-t-[2.5rem] border-t border-outline-variant/20 bg-surface-container-high text-on-surface shadow-2xl backdrop-blur-3xl transition-[transform,opacity] motion-reduce:translate-y-0 motion-reduce:scale-100 sm:my-auto sm:rounded-3xl sm:border ${
          isAnimate
            ? "translate-y-0 scale-100 opacity-100 duration-[380ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            : "translate-y-full opacity-0 duration-[220ms] ease-in sm:translate-y-8 sm:scale-95"
        }`}
      >
        <div className="shrink-0 px-8 pt-6 pb-3 sm:px-10 sm:pt-8 sm:pb-4">
          {/* Mobile Handle */}
          <div className="mx-auto mb-6 h-1.5 w-12 rounded-full bg-on-surface/15 sm:hidden" />

          <div className="flex items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <Timer
                className="h-6 w-6 shrink-0 transition-colors duration-500"
                style={{
                  color: "var(--dynamic-primary)",
                  filter: "drop-shadow(0 0 8px var(--dynamic-glow))",
                }}
              />
              <h2 id="timer-modal-title" className="text-2xl font-bold tracking-tight">
                Custom Timer
              </h2>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-on-surface-variant transition-[color,background-color,transform] duration-150 hover:bg-on-surface/5 hover:text-on-surface active:scale-90"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="dialog-scroll min-h-0 flex-1 overflow-y-auto px-8 pt-1 pb-8 sm:px-10 sm:pb-10">
          <p className="mb-10 text-sm leading-relaxed text-on-surface-variant">
            Set a duration for your {activeNoise} soundscape.
          </p>

          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <label
                htmlFor="duration"
                className="text-xs font-bold tracking-[0.2em] uppercase"
                style={{ color: "var(--dynamic-primary)" }}
              >
                Duration (Minutes)
              </label>
              <input
                id="duration"
                ref={inputRef}
                type="number"
                min="1"
                max="720"
                step="1"
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="e.g. 45"
                value={customValue}
                onChange={(e) => {
                  setCustomValue(e.target.value);
                  if (validationError) {
                    setValidationError(null);
                  }
                }}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                aria-invalid={validationError !== null}
                aria-describedby={validationError ? "duration-error" : undefined}
                className="rounded-2xl border border-outline-variant/20 bg-surface-container-highest/50 px-6 py-4 text-lg font-medium transition-[border-color,box-shadow] duration-200 outline-none focus:ring-2 focus:ring-inset"
                style={{
                  ["--tw-ring-color" as string]: "var(--dynamic-primary)",
                  borderColor: validationError
                    ? "var(--color-error)"
                    : customValue
                      ? "var(--dynamic-primary)"
                      : undefined,
                }}
              />
              {validationError && (
                <p id="duration-error" role="alert" className="text-xs font-medium text-error">
                  {validationError}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={!isValid && customValue.trim() === ""}
              className="mb-6 w-full rounded-2xl py-5 font-bold transition-[transform,opacity] duration-150 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 sm:mb-0"
              style={{
                backgroundColor: "var(--dynamic-primary)",
                color: "var(--dynamic-text)",
                boxShadow: "0 10px 20px -5px var(--dynamic-glow)",
                paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))",
              }}
            >
              Set Timer
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
};
