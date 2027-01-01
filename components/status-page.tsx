import React from "react";

interface StatusPageProps {
  icon: React.ReactNode;
  iconTone?: "primary" | "error";
  title: string;
  description: string;
  action: React.ReactNode;
  headingAs?: "h1" | "h2";
}

export function StatusPage({
  icon,
  iconTone = "primary",
  title,
  description,
  action,
  headingAs = "h2",
}: StatusPageProps) {
  const badgeClass = iconTone === "error" ? "bg-error/10 text-error" : "bg-primary/10 text-primary";
  const Heading = headingAs;

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-8 bg-surface px-6 text-center">
      <div className={`flex h-20 w-20 items-center justify-center rounded-full ${badgeClass}`}>
        {icon}
      </div>

      <div className="space-y-3">
        <Heading className="text-2xl font-bold tracking-tight text-on-surface">{title}</Heading>
        <p className="max-w-xs text-sm leading-relaxed text-on-surface-variant">{description}</p>
      </div>

      {action}
    </div>
  );
}
