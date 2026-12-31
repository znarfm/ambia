"use client";

import { Waves } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex h-dvh flex-col items-center justify-center gap-6 bg-surface">
      <div className="relative">
        <div className="absolute inset-0 animate-ping rounded-full bg-primary/20"></div>
        <Waves className="h-12 w-12 animate-pulse text-primary" />
      </div>
      <p className="font-manrope text-sm font-light tracking-[0.3em] text-on-surface-variant uppercase">
        Ambia is warming up...
      </p>
    </div>
  );
}
