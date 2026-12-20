"use client";

import { useState } from "react";

const steps = [
  {
    short: "Loved",
    title: "About 8,000 Spotify likes",
    body: "Liked tracks plus play history.",
  },
  {
    short: "Replay",
    title: "3 plays of 30 seconds",
    body: "Most-played first. Under 3 waits.",
  },
  {
    short: "List",
    title: "Acquire list, no dupes",
    body: "Already owned stays out.",
  },
  {
    short: "Buy",
    title: "Bought in sessions",
    body: "Manual purchase only.",
  },
  {
    short: "Sound",
    title: "250 kbps floor",
    body: "Under 250 kbps stays out.",
  },
  {
    short: "Cue",
    title: "Cued in Rekordbox",
    body: "Analyzed and ready to practice.",
  },
  {
    short: "Crate",
    title: "USB for the CDJs",
    body: "Export the crate and play.",
  },
];

const tracks = [
  { title: "Under Your Spell", artist: "Snow Strippers", plays: 207, kbps: 320, owned: false },
  { title: "Constant Repeat", artist: "Charli XCX", plays: 126, kbps: 320, owned: false },
  { title: "I Go (DJ Koze Remix)", artist: "Peggy Gou", plays: 124, kbps: 320, owned: false },
  { title: "Turn Me On", artist: "Black Coffee", plays: 19, kbps: 202, owned: false },
  { title: "poster boy", artist: "2hollis", plays: 139, kbps: 320, owned: true },
  { title: "Dance Dance Dance!", artist: "Barry Can't Swim", plays: 2, kbps: 320, owned: false },
];

type Track = (typeof tracks)[number];

function storyFor(track: Track, step: number): { label: string; moving: boolean } {
  const replayed = track.plays >= 3;
  const clean = track.kbps >= 250;

  if (step === 0) return { label: "A song I love", moving: true };
  if (!replayed) return { label: "Hasn't stuck yet", moving: false };
  if (step === 1) return { label: "I keep coming back", moving: true };
  if (track.owned) return { label: "Already in the crate", moving: false };
  if (step === 2) return { label: "On the short list", moving: true };
  if (step === 3) {
    return clean
      ? { label: "I'll pick this up", moving: true }
      : { label: "I'll hear the file first", moving: true };
  }
  if (!clean) return { label: "Too thin to play out", moving: false };
  if (step === 4) return { label: "Sounds good enough", moving: true };
  if (step === 5) return { label: "Cued for practice", moving: true };
  return { label: "In the crate", moving: true };
}

export function PipelineStepper() {
  const [step, setStep] = useState(0);
  const current = steps[step];

  function move(next: number) {
    setStep(Math.min(steps.length - 1, Math.max(0, next)));
  }

  return (
    <div
      className="w-full min-w-0 rounded-3xl border border-line bg-panel"
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          move(step + 1);
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          move(step - 1);
        }
      }}
    >
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 sm:px-5">
        <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">Pipeline</p>
        <p className="font-mono text-[11px] text-meta">
          {String(step + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
        </p>
      </div>
      <ol className="flex w-full min-w-0 gap-2 overflow-x-auto px-4 py-4 sm:px-5">
        {steps.map((item, index) => {
          const active = index === step;
          return (
            <li key={item.short} className="shrink-0">
              <button
                type="button"
                aria-current={active ? "step" : undefined}
                onClick={() => setStep(index)}
                className={`min-h-11 rounded-full border px-3 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors duration-200 ${
                  active ? "border-low bg-canvas text-ink" : "border-line text-meta hover:border-low/70 hover:text-ink"
                }`}
              >
                {String(index + 1).padStart(2, "0")} {item.short}
              </button>
            </li>
          );
        })}
      </ol>
      <div className="grid gap-6 px-4 pb-5 sm:px-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <h3 className="text-2xl tracking-tight text-ink">{current.title}</h3>
          <p className="mt-3 text-base leading-7 text-muted">{current.body}</p>
          <div className="mt-5 flex gap-2">
            <button
              type="button"
              onClick={() => move(step - 1)}
              disabled={step === 0}
              className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm text-ink transition-colors duration-200 hover:bg-panel-2 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => move(step + 1)}
              disabled={step === steps.length - 1}
              className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-sm text-canvas transition-colors duration-200 hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
          <p className="mt-4 font-mono text-[11px] tracking-[0.08em] text-meta uppercase">Arrow keys move the step</p>
        </div>
        <ul aria-label="Songs at this step" className="min-w-0 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-canvas">
          {tracks.map((track) => {
            const status = storyFor(track, step);
            return (
              <li key={track.title} className="px-4 py-3.5 sm:px-5">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <p className="min-w-0 text-[15px] leading-6 text-ink">
                    <span className="font-medium">{track.title}</span>
                    <span className="text-meta"> · {track.artist}</span>
                  </p>
                  <p className={`shrink-0 text-sm ${status.moving ? "text-ink" : "text-meta"}`}>{status.label}</p>
                </div>
                <p className="mt-1 font-mono text-[11px] tracking-[0.06em] text-meta">
                  {track.plays} plays · {track.kbps} kbps
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
