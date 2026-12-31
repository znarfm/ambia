"use client";

import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { useWebHaptics } from "web-haptics/react";

import { NoiseSection } from "../components/noise-section";
import { Header } from "../components/header";
import { Footer } from "../components/footer";
import { NavDots } from "../components/nav-dots";
import { AboutModal } from "../components/about-modal";

import { useNoise, NOISE_TYPES } from "../hooks/use-noise";
import type { NoiseType } from "../hooks/use-noise";
import { useTimer } from "../hooks/use-timer";
import { useMediaSession } from "../hooks/use-media-session";
import { useKeyboardShortcuts } from "../hooks/use-keyboard-shortcuts";
import { useAmbiaPersistence } from "../hooks/use-ambia-persistence";
import { useEmotion } from "../hooks/use-emotion";
import { useEmotionNoise } from "../hooks/use-emotion-noise";
import { formatTime } from "../utils/format-time";
import { throttle } from "../utils/throttle";

function isNoiseType(value: string): value is NoiseType {
  return NOISE_TYPES.some((t: NoiseType) => t === value);
}

const TimerModal = dynamic(
  () => import("../components/timer-modal").then((mod) => mod.TimerModal),
  { ssr: false },
);

const AURA_COLORS = {
  white: ["bg-white/20", "bg-sky-400/10"],
  pink: ["bg-rose-400/30", "bg-rose-300/15"],
  brown: ["bg-orange-900/30", "bg-orange-950/20"],
};

export default function Home() {
  const haptic = useWebHaptics();
  const { setTheme, resolvedTheme } = useTheme();

  const [isMounted, setIsMounted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(65);
  const [activeNoise, setActiveNoise] = useState<NoiseType>("white");
  const [isEmotionEnabled, setIsEmotionEnabled] = useState(false);

  const [isTimerModalOpen, setIsTimerModalOpen] = useState(false);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);

  const sectionsRef = useRef<Array<HTMLElement | null>>([]);
  const dummyAudioRef = useRef<HTMLAudioElement | null>(null);
  const volumeRef = useRef(volume);
  const timeLeftRef = useRef<number | null>(null);

  const { start, stop, setVolume: setAudioVolume } = useNoise();

  const handleStopAudio = useCallback(() => {
    setIsPlaying(false);
    stop();
    if (dummyAudioRef.current) {
      dummyAudioRef.current.pause();
      dummyAudioRef.current.currentTime = 0;
    }
  }, [stop]);

  const { timeLeft, activeTimer, handleTimerSelect, setTimer, clearTimer } = useTimer(
    isMounted,
    isPlaying,
    handleStopAudio,
  );

  const openAbout = useCallback(() => {
    if (!isTimerModalOpen) {
      setIsAboutModalOpen(true);
    }
  }, [isTimerModalOpen]);

  const openTimer = useCallback(() => {
    if (!isAboutModalOpen) {
      setIsTimerModalOpen(true);
    }
  }, [isAboutModalOpen]);

  const stopAll = useCallback(() => {
    handleStopAudio();
    clearTimer();
  }, [handleStopAudio, clearTimer]);

  useAmbiaPersistence({
    volume,
    setVolume,
    activeNoise,
    setActiveNoise,
    setAudioVolume,
    isMounted,
    setIsMounted,
    sectionsRef,
    isEmotionEnabled,
    setIsEmotionEnabled,
  });

  const scrollToSection = useCallback(
    (index: number) => {
      void haptic.trigger("selection");
      sectionsRef.current[index]?.scrollIntoView({ behavior: "smooth" });
    },
    [haptic],
  );

  const handleEmotionError = useCallback(() => {
    setIsEmotionEnabled(false);
  }, []);

  const { dominantEmotion, stream } = useEmotion(isEmotionEnabled, handleEmotionError);

  useEmotionNoise({
    dominantEmotion,
    activeNoise,
    setActiveNoise,
    scrollToSection,
  });

  const handlePlayPause = useCallback(() => {
    const nextState = !isPlaying;
    setIsPlaying(nextState);
    if (nextState) {
      void haptic.trigger("medium");
      void start(activeNoise, volume, timeLeft || undefined, handleStopAudio);
      void dummyAudioRef.current?.play().catch(() => {});
    } else {
      void haptic.trigger("light");
      stop();
      dummyAudioRef.current?.pause();
    }
  }, [isPlaying, activeNoise, volume, start, stop, haptic, timeLeft, handleStopAudio]);

  useEffect(() => {
    volumeRef.current = volume;
  }, [volume]);

  useEffect(() => {
    timeLeftRef.current = timeLeft;
  }, [timeLeft]);

  // Sync audio when noise type changes while playing
  useEffect(() => {
    if (isPlaying && isMounted) {
      void start(activeNoise, volumeRef.current, timeLeftRef.current || undefined, handleStopAudio);
    }
  }, [activeNoise, isPlaying, isMounted, start, handleStopAudio]);

  useMediaSession({
    isPlaying,
    activeNoise,
    onPlay: handlePlayPause,
    onPause: handlePlayPause,
    onStop: stopAll,
    onPrevious: () => {
      const idx = (NOISE_TYPES.indexOf(activeNoise) - 1 + 3) % 3;
      scrollToSection(idx);
    },
    onNext: () => {
      const idx = (NOISE_TYPES.indexOf(activeNoise) + 1) % 3;
      scrollToSection(idx);
    },
  });

  useKeyboardShortcuts({
    onPlayPause: handlePlayPause,
    onPrevSection: () => {
      const idx = (NOISE_TYPES.indexOf(activeNoise) - 1 + 3) % 3;
      scrollToSection(idx);
    },
    onNextSection: () => {
      const idx = (NOISE_TYPES.indexOf(activeNoise) + 1) % 3;
      scrollToSection(idx);
    },
    onVolUp: () => setVolume((v) => Math.min(100, v + 5)),
    onVolDown: () => setVolume((v) => Math.max(0, v - 5)),
    onToggleTheme: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
    onOpenTimer: openTimer,
    onOpenAbout: openAbout,
    onToggleEmotion: () => setIsEmotionEnabled(!isEmotionEnabled),
  });

  const throttledVolumeWheel = useMemo(
    () =>
      throttle((deltaY: number) => {
        void haptic.trigger("selection");
        setVolume((v) => (deltaY > 0 ? Math.max(0, v - 2) : Math.min(100, v + 2)));
      }, 50),
    [haptic],
  );

  // Intersection Observer for scroll sync
  useEffect(() => {
    if (!isMounted) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && isNoiseType(entry.target.id)) {
            setActiveNoise(entry.target.id);
          }
        });
      },
      { root: document.querySelector(".snap-container"), threshold: 0.5 },
    );
    const sections = sectionsRef.current;
    sections.forEach((s) => s && observer.observe(s));
    return () => observer.disconnect();
  }, [isMounted]);

  return (
    <div className={`flex h-dvh flex-col transition-colors duration-700 noise-${activeNoise}`}>
      <Header
        isMounted={isMounted}
        resolvedTheme={resolvedTheme}
        setTheme={setTheme}
        setIsAboutModalOpen={openAbout}
        isEmotionEnabled={isEmotionEnabled}
        setIsEmotionEnabled={setIsEmotionEnabled}
        stream={stream}
        dominantEmotion={dominantEmotion}
      />

      <NavDots activeNoise={activeNoise} scrollToSection={scrollToSection} />

      <main className="snap-container flex-grow overflow-y-auto">
        <NoiseSection
          ref={(el) => {
            sectionsRef.current[0] = el;
          }}
          id="white"
          title="WHITE"
          level="High"
          bgClass="bg-surface"
          overlayGradient="bg-gradient-to-b from-white/10 to-transparent"
          description="A static, pure wall of sound. Designed to mask sharp environmental interruptions and sharpen focus."
          auraColors={AURA_COLORS.white}
          isActive={activeNoise === "white"}
        />
        <NoiseSection
          ref={(el) => {
            sectionsRef.current[1] = el;
          }}
          id="pink"
          title="PINK"
          level="Mid"
          bgClass="bg-surface-container-low"
          description="Balanced and natural, mimicking the steady rhythm of rainfall or wind through heavy autumn leaves."
          auraColors={AURA_COLORS.pink}
          isActive={activeNoise === "pink"}
        />
        <NoiseSection
          ref={(el) => {
            sectionsRef.current[2] = el;
          }}
          id="brown"
          title="BROWN"
          level="Deep"
          bgClass="bg-surface-container-lowest"
          description="A deep, powerful rumble. Mimics the roar of a distant ocean or the low hum of a cavernous space."
          auraColors={AURA_COLORS.brown}
          isActive={activeNoise === "brown"}
        />
      </main>

      <Footer
        isPlaying={isPlaying}
        volume={volume}
        timeLeft={timeLeft}
        activeTimer={activeTimer}
        formatTime={formatTime}
        handleTimerSelect={handleTimerSelect}
        setIsTimerModalOpen={openTimer}
        handlePlayPause={handlePlayPause}
        scrollToSection={scrollToSection}
        activeNoise={activeNoise}
        setVolume={setVolume}
        handleVolumeWheel={(e) => throttledVolumeWheel(e.deltaY)}
      />

      <TimerModal
        isOpen={isTimerModalOpen}
        onClose={() => setIsTimerModalOpen(false)}
        activeNoise={activeNoise}
        onSetCustomTimer={(mins) => setTimer(mins, `${mins}M`)}
      />

      <AboutModal isOpen={isAboutModalOpen} onClose={() => setIsAboutModalOpen(false)} />

      <audio
        ref={dummyAudioRef}
        loop
        className="hidden"
        src="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA=="
      />
    </div>
  );
}
