"use client";

import { Waves } from "lucide-react";

export default function OfflinePage() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-surface p-6 text-center">
      <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-surface-variant/30 backdrop-blur-xl">
        <Waves className="h-12 w-12 text-primary" />
      </div>
      <h1 className="font-manrope text-2xl font-bold tracking-tight text-on-surface">
        Currently Offline
      </h1>
      <p className="mt-2 max-w-xs text-on-surface-variant">
        Ambia is a sanctuary that travels with you. Your saved soundscapes will be available once
        the app is fully cached.
      </p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="mt-8 rounded-full bg-primary px-8 py-3 text-sm font-bold tracking-widest text-on-primary uppercase transition-transform duration-150 hover:scale-105 active:scale-95"
      >
        Try Again
      </button>
    </div>
  );
}
