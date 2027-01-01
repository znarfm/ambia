"use client";

import { useEffect } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { StatusPage } from "../components/status-page";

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
    <StatusPage
      icon={<AlertCircle className="h-10 w-10" />}
      iconTone="error"
      title="Something went wrong"
      description="We encountered an unexpected error while preparing your soundscape."
      action={
        <button
          type="button"
          onClick={() => reset()}
          className="flex items-center gap-2 rounded-xl bg-primary px-8 py-4 font-bold text-on-primary transition-transform active:scale-95"
        >
          <RefreshCw className="h-4 w-4" />
          Try Again
        </button>
      }
    />
  );
}
