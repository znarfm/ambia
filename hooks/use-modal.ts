import { useState, useEffect, useCallback, useRef } from "react";
import { useWebHaptics } from "web-haptics/react";

const EXIT_DURATION_MS = 220;

interface UseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function useModal({ isOpen, onClose }: UseModalProps) {
  const haptic = useWebHaptics();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [isAnimate, setIsAnimate] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const handleClose = useCallback(() => {
    void haptic.trigger("light");
    setIsAnimate(false);
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      closeTimerRef.current = null;
      dialogRef.current?.close();
      onClose();
    }, EXIT_DURATION_MS);
  }, [onClose, haptic, clearCloseTimer]);

  useEffect(() => {
    return clearCloseTimer;
  }, [clearCloseTimer]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (isOpen) {
      clearCloseTimer();
      if (!dialog.open) {
        dialog.showModal();
      }
      let innerFrame = 0;
      const outerFrame = requestAnimationFrame(() => {
        innerFrame = requestAnimationFrame(() => setIsAnimate(true));
      });
      return () => {
        cancelAnimationFrame(outerFrame);
        cancelAnimationFrame(innerFrame);
      };
    }

    const frame = requestAnimationFrame(() => setIsAnimate(false));
    const timer = setTimeout(() => {
      if (dialog.open) {
        dialog.close();
      }
    }, EXIT_DURATION_MS);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [isOpen, clearCloseTimer]);

  return {
    dialogRef,
    isAnimate,
    handleClose,
  };
}
