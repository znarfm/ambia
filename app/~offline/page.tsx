"use client";

import { Waves } from "lucide-react";
import { StatusPage } from "../../components/status-page";

export default function OfflinePage() {
  return (
    <StatusPage
      headingAs="h1"
      icon={<Waves className="h-10 w-10" />}
      title="Currently Offline"
      description="Ambia is a sanctuary that travels with you. Your saved soundscapes will be available once the app is fully cached."
      action={
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-full bg-primary px-8 py-3 text-sm font-bold tracking-widest text-on-primary uppercase transition-transform duration-150 hover:scale-105 active:scale-95"
        >
          Try Again
        </button>
      }
    />
  );
}
