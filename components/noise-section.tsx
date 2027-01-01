import React from "react";

interface NoiseSectionProps {
  id: string;
  title: string;
  level: string;
  description: string;
  bgClass: string;
  decorative?: React.ReactNode;
  overlayGradient?: string;
  auraColors?: Array<string>;
  isActive?: boolean;
  ref?: React.Ref<HTMLElement>;
}

const BackgroundAura = React.memo<{ colors: Array<string>; isActive: boolean }>(
  ({ colors, isActive }) => {
    const playState = isActive ? "running" : "paused";
    const first = colors[0] ?? "rgba(255,255,255,0.08)";
    const second = colors[1] ?? first;
    return (
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-45 select-none dark:opacity-65">
        <div className="absolute inset-0 transform-gpu [backface-visibility:hidden]">
          <div
            className="absolute -top-[28%] -left-[22%] h-[110%] w-[95%] transform-gpu animate-float-slow"
            style={{
              background: `radial-gradient(ellipse closest-side at 50% 50%, ${first} 0%, transparent 100%)`,
              animationDelay: "0s",
              animationPlayState: playState,
            }}
          ></div>
          <div
            className="absolute -right-[22%] -bottom-[28%] h-[105%] w-[90%] transform-gpu animate-float-slow"
            style={{
              background: `radial-gradient(ellipse closest-side at 50% 50%, ${second} 0%, transparent 100%)`,
              animationDelay: "-5s",
              animationPlayState: playState,
            }}
          ></div>
        </div>
      </div>
    );
  },
);
BackgroundAura.displayName = "BackgroundAura";

export const NoiseSection = React.memo(function NoiseSection({
  id,
  title,
  level,
  description,
  bgClass,
  decorative,
  overlayGradient = "",
  auraColors = ["rgba(255, 255, 255, 0.08)", "rgba(255, 255, 255, 0.08)"],
  isActive = true,
  ref,
}: NoiseSectionProps) {
  return (
    <section ref={ref} id={id} className={`snap-section w-full noise-${id} ${bgClass}`}>
      <BackgroundAura colors={auraColors} isActive={isActive} />

      <div className="absolute inset-0 z-0 opacity-10">
        <div className={`absolute inset-0 ${overlayGradient}`}></div>
      </div>

      <div className="relative z-10 px-12 text-center sm:px-14 md:px-6">
        <h2
          className="text-[clamp(3.25rem,17vw,5rem)] leading-none font-extrabold tracking-tighter md:text-[8rem]"
          style={{
            color: "var(--dynamic-primary)",
          }}
        >
          {title}
        </h2>
        <p className="mx-auto mt-8 max-w-md text-lg leading-relaxed font-light text-on-surface-variant">
          {description}
        </p>
        <p className="mt-4 text-xs font-medium tracking-[0.2em] text-on-surface-variant uppercase">
          Frequency Level: {level}
        </p>
      </div>
      {decorative}
    </section>
  );
});

NoiseSection.displayName = "NoiseSection";
