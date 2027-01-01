"use client";

import React from "react";
import { NOISE_TYPES } from "../hooks/use-noise";

interface NavDotsProps {
  activeNoise: string;
  scrollToSection: (idx: number) => void;
}

export function NavDots({ activeNoise, scrollToSection }: NavDotsProps) {
  return (
    <nav
      aria-label="Soundscapes"
      className="z-40 flex flex-shrink-0 flex-row items-center justify-center gap-1 bg-surface py-1 transition-colors duration-500 md:fixed md:top-1/2 md:right-10 md:left-auto md:-translate-y-1/2 md:flex-col md:gap-2 md:bg-transparent md:py-0"
    >
      {NOISE_TYPES.map((type, idx) => (
        <button
          key={type}
          type="button"
          onClick={() => scrollToSection(idx)}
          className="group relative flex h-11 w-11 items-center justify-center rounded-full"
          aria-label={`Scroll to ${type} noise`}
          aria-current={activeNoise === type ? "true" : undefined}
        >
          <div
            className={`h-2.5 w-2.5 rounded-full transition-[transform,background-color,box-shadow] duration-500 ${
              activeNoise === type ? "scale-125" : "bg-on-surface/20 hover:bg-on-surface/40"
            }`}
            style={{
              backgroundColor: activeNoise === type ? "var(--dynamic-primary)" : undefined,
              boxShadow: activeNoise === type ? "0 0 15px var(--dynamic-glow)" : undefined,
            }}
          ></div>
          <span className="pointer-events-none absolute right-full mr-4 hidden scale-90 rounded-md border border-outline-variant/10 bg-surface px-2 py-1 text-[10px] font-bold text-on-surface opacity-0 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100 group-hover:opacity-100 group-hover:delay-150 group-focus-visible:scale-100 group-focus-visible:opacity-100 md:block">
            {type.toUpperCase()}
          </span>
        </button>
      ))}
    </nav>
  );
}
