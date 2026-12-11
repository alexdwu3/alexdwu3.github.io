import { useId } from "react";
import topTrack from "@/data/top-track.json";

const LOW = "var(--color-low, #5b93ff)";
const MID = "var(--color-mid, #3dce8a)";
const HIGH = "var(--color-high, #ff5d3a)";

const PERIOD_LABEL: Record<string, string> = {
  LAST_30_DAYS: "Last 30 days",
};

type Band = {
  low: number;
  mid: number;
  high: number;
};

function bandShares(band: Band) {
  const low = Math.max(0, band.low);
  const mid = Math.max(0, band.mid);
  const high = Math.max(0, band.high);
  const total = low + mid + high;
  if (total <= 0) return [1 / 3, 1 / 3, 1 / 3] as const;
  return [low / total, mid / total, high / total] as const;
}

if (topTrack.bars.length !== topTrack.bands.length) {
  throw new Error("Top track waveform bars and bands are different lengths.");
}

function TrackWaveform({ title, artist }: { title: string; artist: string }) {
  const bars = topTrack.bars;
  const bands = topTrack.bands;
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const barWidth = 0.74;

  return (
    <svg
      viewBox={`0 0 ${bars.length} 100`}
      preserveAspectRatio="none"
      role="img"
      aria-label={`${title} by ${artist}. Bar height is loudness. From the bottom, blue is low frequency, green is mid, and orange is high.`}
      className="track-waveform block h-24 w-full"
    >
      <defs>
        {bars.map((_, index) => {
          const [lowShare, midShare] = bandShares(bands[index]);
          const midEnd = lowShare + midShare;
          const id = `${reactId}-b${index}`;
          return (
            <linearGradient
              key={id}
              id={id}
              gradientUnits="objectBoundingBox"
              x1="0"
              y1="1"
              x2="0"
              y2="0"
            >
              <stop offset="0" stopColor={LOW} />
              <stop offset={lowShare} stopColor={LOW} />
              <stop offset={lowShare} stopColor={MID} />
              <stop offset={midEnd} stopColor={MID} />
              <stop offset={midEnd} stopColor={HIGH} />
              <stop offset="1" stopColor={HIGH} />
            </linearGradient>
          );
        })}
      </defs>
      {bars.map((amplitude, index) => {
        const height = Math.max(0, Math.min(1, amplitude)) * 100;
        const id = `${reactId}-b${index}`;
        return (
          <g key={id}>
            <rect x={index} y="0" width="1" height="100" fill="transparent" />
            <rect
              x={index + (1 - barWidth) / 2}
              y={100 - height}
              width={barWidth}
              height={height}
              fill={`url(#${id})`}
            />
          </g>
        );
      })}
    </svg>
  );
}

export function TopTrack({ className = "" }: { className?: string }) {
  const { track } = topTrack;
  const periodLabel = PERIOD_LABEL[topTrack.period] ?? topTrack.period;
  const lastfm = {
    href: track.lastfmUrl,
    target: "_blank" as const,
    rel: "noopener noreferrer",
  };

  return (
    <section
      aria-label={`${periodLabel} top track`}
      className={`min-w-0 rounded-3xl border border-line bg-panel p-4 ${className}`}
    >
      <p className="font-mono text-[11px] tracking-[0.16em] text-meta uppercase">
        Top track · {periodLabel}
      </p>
      <p className="mt-3 text-xl tracking-tight">
        <a {...lastfm} className="text-ink underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:decoration-line">
          {track.title}
        </a>
      </p>
      <p className="mt-1 text-sm leading-6 text-muted">
        {track.artist}
        <span className="text-meta"> · {track.album}</span>
      </p>
      <div className="mt-4">
        <TrackWaveform title={track.title} artist={track.artist} />
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <a
          {...lastfm}
          className="font-mono text-[11px] tracking-[0.12em] text-low uppercase underline decoration-line underline-offset-4 hover:text-ink"
        >
          {track.scrobbles} plays · Last.fm
        </a>
        <p className="flex items-center gap-3 font-mono text-[10px] tracking-[0.14em] text-meta uppercase" aria-hidden="true">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-[2px] bg-low" />
            Low
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-[2px] bg-mid" />
            Mid
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-[2px] bg-high" />
            High
          </span>
        </p>
      </div>
    </section>
  );
}
