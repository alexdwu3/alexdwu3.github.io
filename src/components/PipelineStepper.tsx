"use client";

import { useState } from "react";

const steps = [
  {
    short: "Liked",
    title: "Spotify Liked songs",
    body: "The pile starts at about 8,000 liked tracks, plus streaming history. A play counts only if it lasts 30 seconds or more.",
  },
  {
    short: "3-play",
    title: "The 3-play filter",
    body: "Three or more qualifying plays go to the buy pile, most-played first. Fewer than three go to a test bucket and wait.",
  },
  {
    short: "Notion",
    title: "Notion triage",
    body: "The buy pile becomes an acquire list. Tracks already in the library are marked so they are not purchased again.",
  },
  {
    short: "Buy",
    title: "Purchase in sessions",
    body: "Crates are bought in sessions against a finite budget, not the whole list at once. Nothing is purchased automatically.",
  },
  {
    short: "Quality",
    title: "250 kbps floor",
    body: "A file under 250 kbps does not enter the library. 250 kbps or higher clears the floor and lands in the inbox folder.",
  },
  {
    short: "Rekordbox",
    title: "Rekordbox analysis",
    body: "Cleared tracks are analyzed, cued, and prepared for export. This is the last check before the USB.",
  },
  {
    short: "USB",
    title: "USB library",
    body: "Rekordbox exports the crate to USB. auxjack-the-ripper is the public repo for the library tooling around this flow.",
  },
];

const samples = [
  { id: "A", plays: 18, kbps: 320, owned: false },
  { id: "B", plays: 9, kbps: 256, owned: false },
  { id: "C", plays: 4, kbps: 128, owned: false },
  { id: "D", plays: 3, kbps: 320, owned: true },
  { id: "E", plays: 2, kbps: 320, owned: false },
  { id: "F", plays: 1, kbps: 192, owned: false },
];

type Tone = "buy" | "hold" | "drop" | "wait";

function statusFor(track: (typeof samples)[number], step: number): { label: string; tone: Tone } {
  const buy = track.plays >= 3;
  const quality = track.kbps >= 250;
  if (step === 0) return { label: "In Liked songs", tone: "wait" };
  if (!buy) return { label: "Test bucket", tone: "hold" };
  if (step === 1) return { label: "Buy pile", tone: "buy" };
  if (track.owned) return { label: "Already owned — skip", tone: "drop" };
  if (step === 2) return { label: "On the acquire list", tone: "buy" };
  if (step === 3) return { label: quality ? "Buy this session" : "Held for a quality check", tone: quality ? "buy" : "hold" };
  if (!quality) return { label: "Under 250 kbps — rejected", tone: "drop" };
  if (step === 4) return { label: "Passes the quality floor", tone: "buy" };
  if (step === 5) return { label: "Analyzed in Rekordbox", tone: "buy" };
  return { label: "On the USB", tone: "buy" };
}

const toneClass: Record<Tone, string> = {
  buy: "text-mid",
  hold: "text-amber",
  drop: "text-high",
  wait: "text-muted",
};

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
              className="inline-flex min-h-11 items-center rounded-full bg-ink px-4 text-sm text-canvas transition-colors duration-200 hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
          <p className="mt-4 font-mono text-[11px] tracking-[0.08em] text-meta uppercase">Arrow keys move the step</p>
        </div>
        <div className="min-w-0 overflow-x-auto rounded-2xl border border-line bg-canvas">
          <table className="w-full min-w-[520px] text-left text-sm">
            <caption className="border-b border-line px-4 py-3 text-left text-meta">
              Illustrative samples, not tracks from the real library, and not purchase counts.
            </caption>
            <thead className="font-mono text-[11px] tracking-[0.12em] text-meta uppercase">
              <tr>
                <th scope="col" className="px-4 py-3 font-normal">
                  Sample
                </th>
                <th scope="col" className="px-4 py-3 text-right font-normal">
                  Plays
                </th>
                <th scope="col" className="px-4 py-3 text-right font-normal">
                  kbps
                </th>
                <th scope="col" className="px-4 py-3 font-normal">
                  At this step
                </th>
              </tr>
            </thead>
            <tbody>
              {samples.map((track) => {
                const status = statusFor(track, step);
                return (
                  <tr key={track.id} className="border-t border-line">
                    <th scope="row" className="px-4 py-3 font-medium text-ink">
                      Sample {track.id}
                      {track.owned ? <span className="ml-2 font-mono text-[11px] text-meta">OWNED</span> : null}
                    </th>
                    <td className="px-4 py-3 text-right text-muted tabular-nums">{track.plays}</td>
                    <td className="px-4 py-3 text-right text-muted tabular-nums">{track.kbps}</td>
                    <td className={`px-4 py-3 ${toneClass[status.tone]}`}>{status.label}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
