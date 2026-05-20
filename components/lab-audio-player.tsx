"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Play, Pause, Volume2, VolumeX, RotateCcw, Gauge } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AudioPlayerProps {
  title: string;
  text: string;
}

const SPEEDS = [0.7, 0.85, 1, 1.15, 1.3];
const SPEED_LABELS = ["0.7x", "0.85x", "1x", "1.15x", "1.3x"];

// Deterministic pseudo-random based on seed to avoid hydration mismatch
function seededRandom(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
}

const BAR_COUNT = 24;

// Pre-compute deterministic values so server and client always match
const BAR_BASE_HEIGHTS = Array.from({ length: BAR_COUNT }, (_, i) =>
  20 + Math.sin(i * 0.8) * 15 + Math.cos(i * 1.3) * 10
);
const BAR_RANDOM_OFFSETS = Array.from({ length: BAR_COUNT }, (_, i) =>
  seededRandom(i + 1) * 20
);
const BAR_DURATIONS = Array.from({ length: BAR_COUNT }, (_, i) =>
  400 + seededRandom(i + 100) * 300
);

function WaveformVisualizer({ isPlaying }: { isPlaying: boolean }) {
  return (
    <div className="flex h-8 items-end gap-[2px]" aria-hidden="true">
      {BAR_BASE_HEIGHTS.map((baseHeight, i) => {
        const activeHeight = baseHeight + BAR_RANDOM_OFFSETS[i];
        const idleHeight = Math.max(baseHeight * 0.4, 2);
        return (
          <div
            key={`bar-${i}`}
            className={`w-[3px] rounded-full transition-all duration-200 ${
              isPlaying ? "bg-primary animate-pulse" : "bg-primary/25"
            }`}
            style={{
              height: `${isPlaying ? activeHeight : idleHeight}%`,
              animationDelay: `${i * 50}ms`,
              animationDuration: `${BAR_DURATIONS[i]}ms`,
            }}
          />
        );
      })}
    </div>
  );
}

export function LabAudioPlayer({ title, text }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [speedIndex, setSpeedIndex] = useState(2);
  const [progress, setProgress] = useState(0);
  const [hasKazakhVoice, setHasKazakhVoice] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef(0);
  const estimatedDurationRef = useRef(0);

  // Check for available Kazakh voices
  useEffect(() => {
    function checkVoices() {
      const voices = window.speechSynthesis?.getVoices() ?? [];
      const kkVoice = voices.find(
        (v) =>
          v.lang.startsWith("kk") ||
          v.lang.startsWith("KK") ||
          v.name.toLowerCase().includes("kazakh")
      );
      setHasKazakhVoice(!!kkVoice);
    }
    checkVoices();
    window.speechSynthesis?.addEventListener("voiceschanged", checkVoices);
    return () => {
      window.speechSynthesis?.removeEventListener("voiceschanged", checkVoices);
    };
  }, []);

  const stopProgress = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startProgress = useCallback(() => {
    stopProgress();
    startTimeRef.current = Date.now();
    // Estimate duration: ~150ms per character for Kazakh at speed 1
    estimatedDurationRef.current =
      (text.length * 150) / SPEEDS[speedIndex];
    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min(
        (elapsed / estimatedDurationRef.current) * 100,
        99
      );
      setProgress(pct);
    }, 100);
  }, [text.length, speedIndex, stopProgress]);

  useEffect(() => {
    return () => {
      stopProgress();
      window.speechSynthesis?.cancel();
    };
  }, [stopProgress]);

  // Restart if text changes
  useEffect(() => {
    window.speechSynthesis?.cancel();
    setIsPlaying(false);
    setIsPaused(false);
    setProgress(0);
    stopProgress();
  }, [text, stopProgress]);

  const speak = useCallback(() => {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();
    stopProgress();

    const utterance = new SpeechSynthesisUtterance(text);
    utteranceRef.current = utterance;

    // Try to find a Kazakh voice, fall back to Russian (closest available)
    const voices = window.speechSynthesis.getVoices();
    const kkVoice = voices.find(
      (v) =>
        v.lang.startsWith("kk") ||
        v.lang.startsWith("KK") ||
        v.name.toLowerCase().includes("kazakh")
    );
    const ruVoice = voices.find((v) => v.lang.startsWith("ru"));

    if (kkVoice) {
      utterance.voice = kkVoice;
      utterance.lang = kkVoice.lang;
    } else if (ruVoice) {
      utterance.voice = ruVoice;
      utterance.lang = "ru-RU";
    } else {
      utterance.lang = "kk-KZ";
    }

    utterance.rate = SPEEDS[speedIndex];
    utterance.pitch = 1;
    utterance.volume = isMuted ? 0 : 1;

    utterance.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
      setProgress(100);
      stopProgress();
    };
    utterance.onerror = () => {
      setIsPlaying(false);
      setIsPaused(false);
      setProgress(0);
      stopProgress();
    };

    window.speechSynthesis.speak(utterance);
    setIsPlaying(true);
    setIsPaused(false);
    startProgress();
  }, [text, speedIndex, isMuted, startProgress, stopProgress]);

  const togglePlay = () => {
    if (!("speechSynthesis" in window)) return;

    if (isPlaying && !isPaused) {
      window.speechSynthesis.pause();
      setIsPaused(true);
      stopProgress();
    } else if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
      startProgress();
    } else {
      speak();
    }
  };

  const handleRestart = () => {
    setProgress(0);
    speak();
  };

  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    if (utteranceRef.current) {
      utteranceRef.current.volume = next ? 0 : 1;
    }
  };

  const cycleSpeed = () => {
    const next = (speedIndex + 1) % SPEEDS.length;
    setSpeedIndex(next);
    // If currently playing, restart with new speed
    if (isPlaying) {
      setTimeout(() => speak(), 50);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      {/* Waveform area */}
      <div className="flex items-center justify-center bg-primary/5 px-5 py-3">
        <WaveformVisualizer isPlaying={isPlaying && !isPaused} />
      </div>

      {/* Progress bar */}
      <div className="h-1 w-full bg-muted">
        <div
          className="h-full bg-primary transition-all duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3 px-4 py-3">
        <Button
          size="sm"
          variant="outline"
          className="h-10 w-10 shrink-0 rounded-full bg-transparent p-0"
          onClick={togglePlay}
          aria-label={
            isPlaying && !isPaused
              ? "Кідірту"
              : isPaused
                ? "Жалғастыру"
                : "Ойнату"
          }
        >
          {isPlaying && !isPaused ? (
            <Pause className="h-4 w-4" />
          ) : (
            <Play className="ml-0.5 h-4 w-4" />
          )}
        </Button>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-foreground">
            {title}
          </p>
          <p className="text-xs text-muted-foreground">
            {hasKazakhVoice ? "Қазақ тілінде" : "Аудио түсіндірме"}{" "}
            {isPlaying && !isPaused
              ? "- ойнатылуда..."
              : isPaused
                ? "- кідіртілді"
                : ""}
          </p>
        </div>

        {/* Speed button */}
        <button
          type="button"
          onClick={cycleSpeed}
          className="flex items-center gap-1 rounded-lg border border-border bg-muted/50 px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label={`Жылдамдық: ${SPEED_LABELS[speedIndex]}`}
          title="Жылдамдықты өзгерту"
        >
          <Gauge className="h-3 w-3" />
          {SPEED_LABELS[speedIndex]}
        </button>

        {/* Restart */}
        <button
          type="button"
          onClick={handleRestart}
          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Қайта бастау"
          title="Қайта бастау"
        >
          <RotateCcw className="h-4 w-4" />
        </button>

        {/* Mute */}
        <button
          type="button"
          onClick={toggleMute}
          className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label={isMuted ? "Дыбысты қосу" : "Дыбысты өшіру"}
          title={isMuted ? "Дыбысты қосу" : "Дыбысты өшіру"}
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4" />
          ) : (
            <Volume2 className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );
}
