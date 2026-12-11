"use client";

import { useEffect, useMemo, useRef, useState } from "react";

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
}: {
  bars: readonly number[];
  title: string;
  artist: string;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(124);
  const heights = useMemo(() => downsample(bars, count), [bars, count]);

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

  return (
    <div ref={frameRef} className="mt-6">
      <svg
        viewBox={`0 0 ${count} 100`}
        preserveAspectRatio="none"
        role="img"
        aria-label={`${title} by ${artist}. Mirrored waveform of the track.`}
        className="block h-36 w-full sm:h-40"
      >
        <defs>
          <linearGradient id="top-track-wave" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
            <stop offset="0%" stopColor="#d4d4d8" stopOpacity="0.55" />
            <stop offset="20%" stopColor="#e4e4e7" stopOpacity="0.78" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.92" />
            <stop offset="80%" stopColor="#e4e4e7" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#d4d4d8" stopOpacity="0.55" />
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
          return (
            <line
              key={index}
              x1={index + 0.5}
              x2={index + 0.5}
              y1={CENTER - half}
              y2={CENTER + half}
              stroke="url(#top-track-wave)"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="butt"
            />
          );
        })}
      </svg>
    </div>
  );
}
