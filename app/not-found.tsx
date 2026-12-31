import Link from "next/link";
import { Compass, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex h-dvh flex-col items-center justify-center gap-8 bg-surface px-6 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
        <Compass className="h-10 w-10 text-primary" />
      </div>

      <div className="space-y-3">
        <h2 className="text-2xl font-bold tracking-tight">Lost in the noise</h2>
        <p className="max-w-xs text-sm leading-relaxed text-on-surface-variant">
          The soundscape you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
      </div>

      <Link
        href="/"
        className="flex items-center gap-2 rounded-xl bg-primary px-8 py-4 font-bold text-on-primary transition-transform active:scale-95"
      >
        <Home className="h-4 w-4" />
        Return Home
      </Link>
    </div>
  );
}
