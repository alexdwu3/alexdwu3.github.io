"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

const MIN_BARS = 110;
const MAX_BARS = 140;
const SLOT_PX = 3.5;
const CENTER = 50;
const REACH = 30;

function clamp01(value: number) {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

function downsample(values: readonly number[], count: number) {
  const bucket = values.length / count;
  const averaged = Array.from({ length: count }, (_, index) => {
    const start = index * bucket;
    const end = (index + 1) * bucket;
    let sum = 0;
    let weight = 0;
    const from = Math.floor(start);
    const to = Math.min(values.length, Math.ceil(end));
    for (let i = from; i < to; i += 1) {
      const span = Math.min(end, i + 1) - Math.max(start, i);
      if (span <= 0) continue;
      sum += clamp01(values[i]) * span;
      weight += span;
    }
    return weight > 0 ? sum / weight : 0;
  });

  return averaged.map((value, index) => {
    const prev = averaged[index - 1] ?? value;
    const next = averaged[index + 1] ?? value;
    const neighbors = (prev + next) / 2;
    const delta = value - neighbors;
    if (Math.abs(delta) < 0.28) return value;
    return neighbors + delta * 0.55;
  });
}

export function TrackWaveform({
  bars,
  title,
  artist,
  progress = 0,
  seekable = false,
  compact = false,
  onSeek,
}: {
  bars: readonly number[];
  title: string;
  artist: string;
  progress?: number;
  seekable?: boolean;
  compact?: boolean;
  onSeek?: (ratio: number) => void;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const gradientId = `top-track-wave-${useId().replace(/:/g, "")}`;
  const playedGradientId = `${gradientId}-played`;
  const [count, setCount] = useState(124);
  const heights = useMemo(() => downsample(bars, count), [bars, count]);
  const clampedProgress = clamp01(progress);
  const playedUntil = clampedProgress * count;

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const measure = () => {
      const width = frame.clientWidth;
      if (width <= 0) return;
      const next = Math.round(width / SLOT_PX);
      setCount(Math.min(MAX_BARS, Math.max(MIN_BARS, next)));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  const seekFromClientX = (clientX: number) => {
    const frame = frameRef.current;
    if (!frame || !onSeek) return;
    const rect = frame.getBoundingClientRect();
    if (rect.width <= 0) return;
    onSeek(clamp01((clientX - rect.left) / rect.width));
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!seekable) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    seekFromClientX(event.clientX);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!seekable || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
    seekFromClientX(event.clientX);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!seekable || !onSeek) return;
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      onSeek(clamp01(clampedProgress + 0.05));
    } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      onSeek(clamp01(clampedProgress - 0.05));
    } else if (event.key === "Home") {
      event.preventDefault();
      onSeek(0);
    } else if (event.key === "End") {
      event.preventDefault();
      onSeek(1);
    }
  };

  return (
    <div
      ref={frameRef}
      className={`${compact ? "mt-4" : "mt-6"} ${seekable ? "cursor-pointer touch-none" : ""}`}
      role={seekable ? "slider" : undefined}
      tabIndex={seekable ? 0 : undefined}
      aria-label={seekable ? `Seek ${title} preview` : undefined}
      aria-valuemin={seekable ? 0 : undefined}
      aria-valuemax={seekable ? 100 : undefined}
      aria-valuenow={seekable ? Math.round(clampedProgress * 100) : undefined}
      onPointerDown={seekable ? onPointerDown : undefined}
      onPointerMove={seekable ? onPointerMove : undefined}
      onKeyDown={seekable ? onKeyDown : undefined}
    >
      <svg
        viewBox={`0 0 ${count} 100`}
        preserveAspectRatio="none"
        role={seekable ? "presentation" : "img"}
        aria-hidden={seekable ? true : undefined}
        aria-label={seekable ? undefined : `${title} by ${artist}. Mirrored waveform of the track.`}
        className={`block w-full ${compact ? "h-20 sm:h-24" : "h-36 sm:h-40"}`}
      >
        <defs>
          <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
            <stop offset="0%" stopColor="#d4d4d8" stopOpacity="0.55" />
            <stop offset="20%" stopColor="#e4e4e7" stopOpacity="0.78" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.92" />
            <stop offset="80%" stopColor="#e4e4e7" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#d4d4d8" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id={playedGradientId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
            <stop offset="0%" stopColor="#f6f3ec" stopOpacity="0.7" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="100%" stopColor="#f6f3ec" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <line
          x1="0"
          x2={count}
          y1={CENTER}
          y2={CENTER}
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        {heights.map((amplitude, index) => {
          const half = Math.max(1.15, amplitude * REACH);
          const played = seekable && index + 0.5 <= playedUntil;
          return (
            <line
              key={index}
              x1={index + 0.5}
              x2={index + 0.5}
              y1={CENTER - half}
              y2={CENTER + half}
              stroke={played ? `url(#${playedGradientId})` : `url(#${gradientId})`}
              strokeOpacity={seekable && !played ? 0.42 : 1}
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="butt"
            />
          );
        })}
        {seekable && clampedProgress > 0 ? (
          <line
            x1={playedUntil}
            x2={playedUntil}
            y1="8"
            y2="92"
            stroke="#f6f3ec"
            strokeOpacity="0.85"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        ) : null}
      </svg>
    </div>
  );
}
