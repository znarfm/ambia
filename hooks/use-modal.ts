import { useState, useEffect, useCallback, useRef } from "react";
import { useWebHaptics } from "web-haptics/react";

interface UseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function useModal({ isOpen, onClose }: UseModalProps) {
  const haptic = useWebHaptics();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [isAnimate, setIsAnimate] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleClose = useCallback(() => {
    void haptic.trigger("light");
    setIsAnimate(false);
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      closeTimerRef.current = null;
      dialogRef.current?.close();
      onClose();
    }, 240);
  }, [onClose, haptic]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (isOpen) {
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
    }, 240);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [isOpen]);

  return {
    dialogRef,
    isAnimate,
    handleClose,
  };
}
