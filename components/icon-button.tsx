import React from "react";

export const ICON_BUTTON_CLASS =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-on-surface-variant transition-[color,background-color,transform] duration-150 hover:bg-on-surface/5 hover:text-on-surface active:scale-90";

interface IconButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  tone?: "muted" | "surface";
}

export function IconButton({ tone = "muted", className = "", ...props }: IconButtonProps) {
  const toneClass = tone === "surface" ? "text-on-surface" : "text-on-surface-variant";
  return (
    <button
      type="button"
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${toneClass} transition-[color,background-color,transform] duration-150 hover:bg-on-surface/5 hover:text-on-surface active:scale-90 ${className}`.trim()}
      {...props}
    />
  );
}
