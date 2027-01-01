import Link from "next/link";
import { Compass, Home } from "lucide-react";
import { StatusPage } from "../components/status-page";

export default function NotFound() {
  return (
    <StatusPage
      icon={<Compass className="h-10 w-10" />}
      title="Lost in the noise"
      description="The soundscape you're looking for doesn't exist or has moved."
      action={
        <Link
          href="/"
          className="flex items-center gap-2 rounded-xl bg-primary px-8 py-4 font-bold text-on-primary transition-transform active:scale-95"
        >
          <Home className="h-4 w-4" />
          Return Home
        </Link>
      }
    />
  );
}
