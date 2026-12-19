"use client";

import { useEffect, useRef, useState } from "react";
import { TrackWaveform } from "@/components/TrackWaveform";
import topTrack from "@/data/top-track.json";

const PERIOD_LABEL: Record<string, string> = {
  LAST_30_DAYS: "Last 30 days",
};

if (topTrack.bars.length !== topTrack.bands.length) {
  throw new Error("Top track waveform bars and bands are different lengths.");
}

function readPreviewUrl(value: unknown) {
  return typeof value === "string" && value.length > 0 ? value : null;
}

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const whole = Math.floor(seconds);
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function PlayIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-0.5 size-4" fill="currentColor">
      <path d="M8.2 5.4c0-.7.8-1.1 1.4-.7l9 6.1c.5.4.5 1.1 0 1.4l-9 6.1c-.6.4-1.4 0-1.4-.7V5.4Z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="currentColor">
      <rect x="6.5" y="5.5" width="3.5" height="13" rx="1" />
      <rect x="14" y="5.5" width="3.5" height="13" rx="1" />
    </svg>
  );
}

export function TopTrack({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  const { track } = topTrack;
  const previewUrl = readPreviewUrl("previewUrl" in topTrack ? topTrack.previewUrl : null);
  const periodLabel = PERIOD_LABEL[topTrack.period] ?? topTrack.period;
  const lastfm = {
    href: track.lastfmUrl,
    target: "_blank" as const,
    rel: "noopener noreferrer",
  };

  const audioRef = useRef<HTMLAudioElement>(null);
  const [previewReady, setPreviewReady] = useState(Boolean(previewUrl));
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    const tick = () => {
      const audio = audioRef.current;
      if (audio && Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
        setCurrentTime(audio.currentTime);
        setProgress(audio.currentTime / audio.duration);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  const syncFromAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextDuration = Number.isFinite(audio.duration) ? audio.duration : 0;
    setDuration(nextDuration);
    setCurrentTime(audio.currentTime);
    setProgress(nextDuration > 0 ? audio.currentTime / nextDuration : 0);
  };

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio || !previewReady) return;
    if (audio.paused) {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
      return;
    }
    audio.pause();
    setPlaying(false);
    syncFromAudio();
  };

  const seekTo = (ratio: number) => {
    const audio = audioRef.current;
    if (!audio || !previewReady) return;
    const nextDuration = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : duration;
    if (nextDuration <= 0) return;
    audio.currentTime = ratio * nextDuration;
    syncFromAudio();
    if (audio.paused) {
      void audio.play().then(
        () => setPlaying(true),
        () => setPlaying(false),
      );
    }
  };

  return (
    <section
      aria-label={`${periodLabel} top track`}
      className={`min-w-0 rounded-3xl border border-line bg-panel ${compact ? "px-5 py-4" : "px-5 py-5 sm:px-6"} ${className}`}
    >
      <div className="flex items-start justify-between gap-4">
        <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Top track · {periodLabel}</p>
        {previewReady && previewUrl ? (
          <button
            type="button"
            onClick={() => void togglePlayback()}
            aria-label={playing ? `Pause ${track.title} preview` : `Play ${track.title} preview`}
            aria-pressed={playing}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-panel-2 text-ink transition-colors duration-200 hover:border-low hover:bg-canvas"
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>
        ) : null}
      </div>
      <p className="mt-3 text-xl tracking-tight">
        <a
          {...lastfm}
          className="text-ink underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:decoration-line"
        >
          {track.title}
        </a>
      </p>
      <p className="mt-1 text-sm leading-6 text-muted">
        {track.artist}
        <span className="text-meta"> · {track.album}</span>
      </p>
      <TrackWaveform
        bars={topTrack.bars}
        title={track.title}
        artist={track.artist}
        progress={progress}
        seekable={previewReady && Boolean(previewUrl)}
        compact={compact}
        onSeek={previewReady && previewUrl ? seekTo : undefined}
      />
      <div className={`${compact ? "mt-4" : "mt-5"} flex items-baseline justify-between gap-4`}>
        <p>
          <a
            {...lastfm}
            className="font-mono text-[11px] tracking-[0.08em] text-meta transition-colors duration-200 hover:text-ink"
          >
            {track.scrobbles} plays · Last.fm ↗
          </a>
        </p>
        {previewReady && previewUrl ? (
          <p className="font-mono text-[11px] tracking-[0.08em] text-meta">
            {formatTime(currentTime)} / {formatTime(duration || 30)}
          </p>
        ) : null}
      </div>
      {previewUrl ? (
        <audio
          ref={audioRef}
          src={previewUrl}
          preload="metadata"
          className="hidden"
          onLoadedMetadata={syncFromAudio}
          onEnded={() => {
            const audio = audioRef.current;
            if (audio) audio.currentTime = 0;
            setPlaying(false);
            setProgress(0);
            setCurrentTime(0);
          }}
          onError={() => {
            setPreviewReady(false);
            setPlaying(false);
            setProgress(0);
            setCurrentTime(0);
          }}
        />
      ) : null}
    </section>
  );
}
