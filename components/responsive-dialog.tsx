"use client";

import React, { useSyncExternalStore } from "react";
import {
  Root as DialogRoot,
  Portal as DialogPortal,
  Overlay as DialogOverlay,
  Content as DialogContent,
  Title as DialogTitle,
  Close as DialogClose,
} from "@radix-ui/react-dialog";
import { Drawer } from "vaul";
import { useWebHaptics } from "web-haptics/react";

const DESKTOP_QUERY = "(min-width: 640px)";

function subscribeDesktop(callback: () => void) {
  const mql = window.matchMedia(DESKTOP_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getDesktopSnapshot() {
  return window.matchMedia(DESKTOP_QUERY).matches;
}

function getServerSnapshot() {
  return true;
}

interface ResponsiveDialogProps {
  isOpen: boolean;
  onClose: () => void;
  maxWidthClass?: string;
  header: React.ReactNode;
  children: React.ReactNode;
}

export function ResponsiveDialogTitle({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const isDesktop = useSyncExternalStore(subscribeDesktop, getDesktopSnapshot, getServerSnapshot);
  if (isDesktop) {
    return <DialogTitle className={className}>{children}</DialogTitle>;
  }
  return <Drawer.Title className={className}>{children}</Drawer.Title>;
}

export function ResponsiveDialogClose({
  className = "",
  ariaLabel,
  children,
}: {
  className?: string;
  ariaLabel: string;
  children: React.ReactNode;
}) {
  const isDesktop = useSyncExternalStore(subscribeDesktop, getDesktopSnapshot, getServerSnapshot);
  if (isDesktop) {
    return (
      <DialogClose className={className} aria-label={ariaLabel}>
        {children}
      </DialogClose>
    );
  }
  return (
    <Drawer.Close className={className} aria-label={ariaLabel}>
      {children}
    </Drawer.Close>
  );
}

export function ResponsiveDialog({
  isOpen,
  onClose,
  maxWidthClass = "max-w-lg",
  header,
  children,
}: ResponsiveDialogProps) {
  const haptic = useWebHaptics();
  const isDesktop = useSyncExternalStore(subscribeDesktop, getDesktopSnapshot, getServerSnapshot);

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      void haptic.trigger("light");
      onClose();
    }
  };

  if (isDesktop) {
    return (
      <DialogRoot open={isOpen} onOpenChange={handleOpenChange}>
        <DialogPortal>
          <DialogOverlay className="desktop-dialog-overlay fixed inset-0 z-50 bg-black/60 backdrop-blur-md" />
          <DialogContent
            aria-describedby={undefined}
            className={`desktop-dialog-content fixed top-1/2 left-1/2 z-50 flex max-h-[90dvh] w-[92%] ${maxWidthClass} -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-3xl border border-outline-variant/20 bg-surface-container-high text-on-surface shadow-2xl backdrop-blur-3xl outline-none`}
          >
            <div className="shrink-0 px-10 pt-8 pb-5">{header}</div>
            <div className="dialog-scroll min-h-0 flex-1 overflow-y-auto px-10 pt-1 pb-10">
              {children}
            </div>
          </DialogContent>
        </DialogPortal>
      </DialogRoot>
    );
  }

  return (
    <Drawer.Root open={isOpen} onOpenChange={handleOpenChange}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md" />
        <Drawer.Content
          aria-describedby={undefined}
          className={`fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[90dvh] w-[92%] ${maxWidthClass} flex-col overflow-hidden rounded-t-[2.5rem] border-t border-outline-variant/20 bg-surface-container-high text-on-surface shadow-2xl backdrop-blur-3xl outline-none`}
        >
          <div className="shrink-0 px-8 pt-6 pb-4">
            <Drawer.Handle className="mx-auto mb-6 h-1.5 w-12 rounded-full bg-on-surface/15" />
            {header}
          </div>
          <div className="dialog-scroll min-h-0 flex-1 overflow-y-auto px-8 pt-1 pb-8">
            {children}
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
