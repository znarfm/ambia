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
  white: ["rgba(255, 255, 255, 0.22)", "rgba(56, 189, 248, 0.14)"],
  pink: ["rgba(251, 113, 133, 0.34)", "rgba(253, 164, 175, 0.2)"],
  brown: ["rgba(124, 45, 18, 0.36)", "rgba(67, 20, 7, 0.26)"],
};

export default function Home() {
  const haptic = useWebHaptics();
  const { setTheme, resolvedTheme } = useTheme();

  const [isMounted, setIsMounted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(65);
  const [activeNoise, setActiveNoise] = useState<NoiseType>("white");
  const [shortcutsEnabled, setShortcutsEnabled] = useState(true);
  const [isEmotionEnabled, setIsEmotionEnabled] = useState(false);
  const [emotionError, setEmotionError] = useState<string | null>(null);
  const [playbackError, setPlaybackError] = useState<string | null>(null);

  const [isTimerModalOpen, setIsTimerModalOpen] = useState(false);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);

  const sectionsRef = useRef<Array<HTMLElement | null>>([]);
  const dummyAudioRef = useRef<HTMLAudioElement | null>(null);
  const previewVideoRef = useRef<HTMLVideoElement | null>(null);
  const volumeRef = useRef(volume);
  const timeLeftRef = useRef<number | null>(null);
  const programmaticScrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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
    shortcutsEnabled,
    setShortcutsEnabled,
    setAudioVolume,
    isMounted,
    setIsMounted,
    sectionsRef,
  });

  const scrollToSection = useCallback(
    (index: number) => {
      void haptic.trigger("selection");
      const targetNoise = NOISE_TYPES[index];
      if (targetNoise) {
        setActiveNoise(targetNoise);
      }
      if (programmaticScrollTimerRef.current !== null) {
        clearTimeout(programmaticScrollTimerRef.current);
      }
      programmaticScrollTimerRef.current = setTimeout(() => {
        programmaticScrollTimerRef.current = null;
      }, 700);
      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      sectionsRef.current[index]?.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    },
    [haptic],
  );

  useEffect(() => {
    return () => {
      if (programmaticScrollTimerRef.current !== null) {
        clearTimeout(programmaticScrollTimerRef.current);
      }
    };
  }, []);

  const handleEmotionError = useCallback((msg: string) => {
    setEmotionError(msg);
    setIsEmotionEnabled(false);
  }, []);

  const { dominantEmotion, isLoadingModels, stream } = useEmotion(
    isEmotionEnabled,
    handleEmotionError,
    previewVideoRef,
  );

  const toggleEmotion = useCallback(() => {
    setEmotionError(null);
    setIsEmotionEnabled((prev) => !prev);
  }, []);

  const toggleShortcuts = useCallback(() => {
    setShortcutsEnabled((prev) => !prev);
  }, []);

  useEmotionNoise({
    dominantEmotion,
    activeNoise,
    setActiveNoise,
    scrollToSection,
  });

  const handlePlayPause = useCallback(() => {
    const nextState = !isPlaying;
    if (nextState) {
      setPlaybackError(null);
      void haptic.trigger("medium");
      setIsPlaying(true);
      void start(activeNoise, volume, timeLeft || undefined, handleStopAudio).then((ok) => {
        if (!ok) {
          setIsPlaying(false);
          setPlaybackError("Could not start audio playback.");
          return;
        }
        void dummyAudioRef.current?.play().catch(() => {});
      });
    } else {
      void haptic.trigger("light");
      setIsPlaying(false);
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
    onToggleEmotion: toggleEmotion,
    isDisabled: isTimerModalOpen || isAboutModalOpen,
    isSingleKeyDisabled: !shortcutsEnabled,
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
        if (programmaticScrollTimerRef.current !== null) {
          return;
        }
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
        isLoadingModels={isLoadingModels}
        emotionError={emotionError}
        onDismissEmotionError={() => setEmotionError(null)}
        playbackError={playbackError}
        onDismissPlaybackError={() => setPlaybackError(null)}
        stream={stream}
        dominantEmotion={dominantEmotion}
        previewVideoRef={previewVideoRef}
      />

      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {isMounted ? `${activeNoise} noise active` : ""}
      </div>

      <div className="relative flex min-h-0 flex-1 flex-col">
        <NavDots activeNoise={activeNoise} scrollToSection={scrollToSection} />

        <main className="snap-container h-full flex-grow overflow-y-auto">
          <NoiseSection
            ref={(el) => {
              sectionsRef.current[0] = el;
            }}
            id="white"
            title="WHITE"
            level="High"
            bgClass="bg-surface"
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
      </div>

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

      <AboutModal
        isOpen={isAboutModalOpen}
        onClose={() => setIsAboutModalOpen(false)}
        isEmotionEnabled={isEmotionEnabled}
        onToggleEmotion={toggleEmotion}
        isShortcutsEnabled={shortcutsEnabled}
        onToggleShortcuts={toggleShortcuts}
        isLoadingModels={isLoadingModels}
        emotionError={emotionError}
      />

      <audio
        ref={dummyAudioRef}
        loop
        className="hidden"
        src="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA=="
      />
    </div>
  );
}
