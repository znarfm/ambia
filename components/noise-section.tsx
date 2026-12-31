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
}

const BackgroundAura = React.memo<{ colors: Array<string> }>(({ colors }) => {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-20 saturate-150 select-none dark:opacity-40">
      <div className="absolute inset-0 scale-[2] transform-gpu [backface-visibility:hidden]">
        <div
          className={`absolute -top-[10%] -left-[10%] h-[80%] w-[80%] scale-[0.5] transform-gpu animate-float-slow rounded-full blur-[30px] will-change-transform md:blur-[50px] ${colors[0]}`}
          style={{ animationDelay: "0s" }}
        ></div>
        <div
          className={`absolute -right-[10%] -bottom-[10%] h-[70%] w-[70%] scale-[0.5] transform-gpu animate-float-slow rounded-full blur-[25px] will-change-transform md:blur-[45px] ${colors[1] || colors[0]}`}
          style={{ animationDelay: "-5s" }}
        ></div>
      </div>
    </div>
  );
});
BackgroundAura.displayName = "BackgroundAura";

export const NoiseSection = React.memo(
  React.forwardRef<HTMLElement, NoiseSectionProps>(
    (
      {
        id,
        title,
        level,
        description,
        bgClass,
        decorative,
        overlayGradient,
        auraColors = ["bg-white/5", "bg-white/5"],
      },
      ref,
    ) => {
      return (
        <section ref={ref} id={id} className={`snap-section w-full noise-${id} ${bgClass}`}>
          <BackgroundAura colors={auraColors} />

          <div className="absolute inset-0 z-0 opacity-10">
            <div className={`absolute inset-0 ${overlayGradient}`}></div>
          </div>

          <div className="relative z-10 px-6 text-center">
            <p
              className="mb-4 text-[10px] font-bold tracking-[0.3em] uppercase opacity-70"
              style={{ color: "var(--dynamic-primary)" }}
            >
              Frequency Level: {level}
            </p>
            <h2
              className="text-[5rem] leading-none font-extrabold tracking-tighter transition-transform duration-700 md:text-[8rem]"
              style={{
                color: "var(--dynamic-primary)",
              }}
            >
              {title}
            </h2>
            <p className="mx-auto mt-8 max-w-md text-lg leading-relaxed font-light text-on-surface-variant">
              {description}
            </p>
          </div>
          {decorative}
        </section>
      );
    },
  ),
);

NoiseSection.displayName = "NoiseSection";
