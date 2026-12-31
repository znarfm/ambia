"use client";

import { useEffect } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex h-dvh flex-col items-center justify-center gap-8 bg-surface px-6 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-error/10">
        <AlertCircle className="h-10 w-10 text-error" />
      </div>

      <div className="space-y-3">
        <h2 className="text-2xl font-bold tracking-tight">Something went wrong</h2>
        <p className="max-w-xs text-sm leading-relaxed text-on-surface-variant">
          We encountered an unexpected error while preparing your soundscape.
        </p>
      </div>

      <button
        type="button"
        onClick={() => reset()}
        className="flex items-center gap-2 rounded-xl bg-primary px-8 py-4 font-bold text-on-primary transition-transform active:scale-95"
      >
        <RefreshCw className="h-4 w-4" />
        Try Again
      </button>
    </div>
  );
}
